import { pool } from "../config/db.ts";
import { env } from "../config/env.ts";
import {
  type ParsedSubject,
  describeDatabase,
  parseSubject,
  problems,
  subjectFolders,
} from "./contentFiles.ts";

// Copies the finished card sets in docs/research/ into the database in
// DATABASE_URL, as drafts that an admin publishes after reading them.
//
//   npm run import-content                     check every subject, change nothing
//   npm run import-content -- --write          add every subject that isn't there yet
//   npm run import-content -- --write css sql  add only these subjects
//
// docs/research/ is git-ignored, so this runs on your own machine, never on
// the host. Subjects whose slug is already in the database are skipped, so
// it's safe to run again after adding new subjects. To add sets to a
// subject that's already there, use import-sets.

// Personal subjects, left out unless named on the command line: drafts are
// admin-only and published content is public, so there is nowhere private
// for them yet. Empty for now: project-deep-dive, employment-history and
// behavioral are personal, but meant to be public.
const PERSONAL: string[] = [];

// ---- Which subjects ---------------------------------------------------------

const args = process.argv.slice(2);
const write = args.includes("--write");
const named = args.filter((arg) => !arg.startsWith("--"));

const folders = await subjectFolders();

for (const slug of named) {
  if (!folders.includes(slug))
    problems.push(`no folder docs/research/${slug}/`);
}
const chosen =
  named.length > 0 ? named : folders.filter((slug) => !PERSONAL.includes(slug));

const subjects: ParsedSubject[] = [];
for (const slug of chosen.filter((slug) => folders.includes(slug))) {
  const subject = await parseSubject(slug);
  if (subject) subjects.push(subject);
}

if (problems.length > 0) {
  console.error(
    `Nothing was imported. Fix these first:\n  ${problems.join("\n  ")}`,
  );
  await pool.end();
  process.exit(1);
}

// ---- Import -----------------------------------------------------------------

const target = describeDatabase(env.databaseUrl);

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
    if (
      takenSlugs.has(subject.slug) ||
      takenNames.has(subject.name.toLowerCase())
    ) {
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
    console.log(
      `  ${write ? "added" : "would add"}  ${subject.slug}: ${subject.sets.length} sets, ${cards} cards`,
    );
  }

  if (write) {
    await client.query("COMMIT");
    console.log(
      `Added ${setCount} sets and ${cardCount} cards to ${target}, all as drafts.`,
    );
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
