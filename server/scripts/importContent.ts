import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "../config/db.ts";
import { env } from "../config/env.ts";

// Copies the finished card sets in docs/research/ into the database in
// DATABASE_URL, as drafts that an admin publishes after reading them.
//
//   npm run import-content                     check every subject, change nothing
//   npm run import-content -- --write          add every subject that isn't there yet
//   npm run import-content -- --write css sql  add only these subjects
//
// docs/research/ is git-ignored, so this runs on your own machine, never on
// the host. Subjects whose slug is already in the database are skipped, so
// it's safe to run again after adding new subjects.

const RESEARCH_DIR = path.resolve(import.meta.dirname, "../../docs/research");

// Personal subjects, left out unless named on the command line: drafts are
// admin-only and published content is public, so there is nowhere private
// for them yet. Empty for now: project-deep-dive, employment-history and
// behavioral are personal, but meant to be public.
const PERSONAL: string[] = [];

// The same limits as the tables and the admin forms.
const LIMITS = {
  name: 60,
  description: 200,
  question: 300,
  answer: 1000,
  cardsPerSet: 30,
};

interface Card {
  question: string;
  answer: string;
}

interface ParsedSet {
  name: string;
  slug: string;
  description: string;
  cards: Card[];
}

interface ParsedSubject {
  name: string;
  slug: string;
  description: string;
  sets: ParsedSet[];
}

// Postgres counts characters, not JavaScript's UTF-16 units.
const length = (text: string) => [...text].length;

// Every problem found, so one run lists them all instead of stopping at the
// first.
const problems: string[] = [];

function check(where: string, label: string, text: string, max: number) {
  if (text.trim() === "") problems.push(`${where}: ${label} is empty`);
  else if (length(text) > max) {
    problems.push(`${where}: ${label} is ${length(text)} characters (max ${max})`);
  }
}

// _subject.md starts with "# Subject: <name>" and "Description: <text>".
async function parseSubject(slug: string): Promise<ParsedSubject | null> {
  const dir = path.join(RESEARCH_DIR, slug);
  const files = (await readdir(dir)).sort();
  const setFiles = files.filter((file) => /^\d+-.+\.md$/.test(file));
  if (setFiles.length === 0) return null; // an empty folder, like postgresql/

  const where = `${slug}/_subject.md`;
  let header = "";
  try {
    header = await readFile(path.join(dir, "_subject.md"), "utf8");
  } catch {
    problems.push(`${where}: missing`);
  }
  const name = header.match(/^# Subject: (.*)$/m)?.[1].trim() ?? "";
  const description = header.match(/^Description: (.*)$/m)?.[1].trim() ?? "";
  check(where, "subject name", name, LIMITS.name);
  check(where, "subject description", description, LIMITS.description);

  const sets: ParsedSet[] = [];
  for (const file of setFiles) {
    sets.push(await parseSet(slug, file));
  }

  const seen = new Set<string>();
  for (const set of sets) {
    const key = set.name.toLowerCase();
    if (seen.has(key)) problems.push(`${slug}: two sets are named "${set.name}"`);
    seen.add(key);
  }

  return { name, slug, description, sets };
}

// A set file is "# Set: <name>", "Description: <text>", then Q:/A: pairs,
// one line each, with blank lines between cards.
async function parseSet(subjectSlug: string, file: string): Promise<ParsedSet> {
  const where = `${subjectSlug}/${file}`;
  const lines = (await readFile(path.join(RESEARCH_DIR, subjectSlug, file), "utf8"))
    .split("\n")
    .map((line) => line.trimEnd());

  let name = "";
  let description = "";
  const cards: Card[] = [];
  let question: string | null = null;

  lines.forEach((line, index) => {
    const at = `${where}:${index + 1}`;
    if (line === "") return;
    if (line.startsWith("# Set: ")) name = line.slice(7).trim();
    else if (line.startsWith("Description: ")) description = line.slice(13).trim();
    else if (line.startsWith("Q: ")) {
      if (question !== null) problems.push(`${at}: question with no answer before it`);
      question = line.slice(3).trim();
    } else if (line.startsWith("A: ")) {
      if (question === null) problems.push(`${at}: answer with no question`);
      else {
        const answer = line.slice(3).trim();
        check(at, "question", question, LIMITS.question);
        check(at, "answer", answer, LIMITS.answer);
        cards.push({ question, answer });
        question = null;
      }
    } else problems.push(`${at}: line isn't # Set:, Description:, Q: or A:`);
  });
  if (question !== null) problems.push(`${where}: the last question has no answer`);

  check(where, "set name", name, LIMITS.name);
  check(where, "set description", description, LIMITS.description);
  if (cards.length === 0) problems.push(`${where}: no cards`);
  if (cards.length > LIMITS.cardsPerSet) {
    problems.push(`${where}: ${cards.length} cards (max ${LIMITS.cardsPerSet})`);
  }

  // "03-array-methods.md" → "array-methods"
  const slug = file.replace(/^\d+-/, "").replace(/\.md$/, "");
  return { name, slug, description, cards };
}

// ---- Which subjects ---------------------------------------------------------

const args = process.argv.slice(2);
const write = args.includes("--write");
const named = args.filter((arg) => !arg.startsWith("--"));

const folders = (await readdir(RESEARCH_DIR, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const slug of named) {
  if (!folders.includes(slug)) problems.push(`no folder docs/research/${slug}/`);
}
const chosen =
  named.length > 0 ? named : folders.filter((slug) => !PERSONAL.includes(slug));

const subjects: ParsedSubject[] = [];
for (const slug of chosen.filter((slug) => folders.includes(slug))) {
  const subject = await parseSubject(slug);
  if (subject) subjects.push(subject);
}

if (problems.length > 0) {
  console.error(`Nothing was imported. Fix these first:\n  ${problems.join("\n  ")}`);
  await pool.end();
  process.exit(1);
}

// ---- Import -----------------------------------------------------------------

// Which database this is about to change, without the password.
const url = new URL(env.databaseUrl);
const target = `"${url.pathname.slice(1)}" on ${url.hostname}`;

const client = await pool.connect();

try {
  // One transaction: either everything is saved or nothing is.
  await client.query("BEGIN");

  // The cards are credited to the first admin, who on Neon is you.
  const admin = await client.query<{ id: string }>(
    "SELECT id FROM users WHERE role = 'admin' ORDER BY id LIMIT 1",
  );
  if (admin.rows.length === 0) {
    throw new Error("No admin yet. Run `npm run create-admin` first.");
  }
  const adminId = admin.rows[0].id;

  // A subject is skipped if its slug or its name is already taken.
  const existing = await client.query<{ slug: string; name: string }>(
    "SELECT slug, lower(name) AS name FROM subjects",
  );
  const takenSlugs = new Set(existing.rows.map((row) => row.slug));
  const takenNames = new Set(existing.rows.map((row) => row.name));

  let setCount = 0;
  let cardCount = 0;
  for (const subject of subjects) {
    if (takenSlugs.has(subject.slug) || takenNames.has(subject.name.toLowerCase())) {
      console.log(`  skipped  ${subject.slug} (already in the database)`);
      continue;
    }

    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO subjects (name, slug, description, created_by)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [subject.name, subject.slug, subject.description, adminId],
    );
    const subjectId = rows[0].id;

    for (const set of subject.sets) {
      const { rows } = await client.query<{ id: string }>(
        `INSERT INTO sets (subject_id, name, slug, description, created_by)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id`,
        [subjectId, set.name, set.slug, set.description, adminId],
      );

      // One at a time, because the ids set the order of the cards.
      for (const card of set.cards) {
        await client.query(
          `INSERT INTO flashcards (set_id, question, answer, created_by)
           VALUES ($1, $2, $3, $4)`,
          [rows[0].id, card.question, card.answer, adminId],
        );
      }
    }

    const cards = subject.sets.reduce((sum, set) => sum + set.cards.length, 0);
    setCount += subject.sets.length;
    cardCount += cards;
    console.log(`  ${write ? "added" : "would add"}  ${subject.slug}: ${subject.sets.length} sets, ${cards} cards`);
  }

  if (write) {
    await client.query("COMMIT");
    console.log(`Added ${setCount} sets and ${cardCount} cards to ${target}, all as drafts.`);
  } else {
    // A dry run still does every insert, so the database's own checks run
    // too, then undoes them.
    await client.query("ROLLBACK");
    console.log(
      `Checked ${setCount} sets and ${cardCount} cards against ${target}. ` +
        "Nothing was saved: add --write to import them.",
    );
  }
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
  await pool.end();
}
