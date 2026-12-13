import { pool } from "../config/db.ts";
import { env } from "../config/env.ts";
import {
  describeDatabase,
  parseSubject,
  problems,
  subjectFolders,
} from "./contentFiles.ts";

// Adds new sets from one subject's folder in docs/research/ to the database
// in DATABASE_URL, already published.
//
//   npm run import-sets -- project-deep-dive                 check its new sets, change nothing
//   npm run import-sets -- project-deep-dive --write         add every set that isn't there yet
//   npm run import-sets -- project-deep-dive 03 05 --write   add only the files starting 03 and 05
//
//   npm run import-sets -- project-deep-dive --into=my-project-deep-dive --write
//                                                            add them to the subject with this slug
//
// Unlike import-content, which skips a subject that's already there, this
// adds sets to an existing subject. The subject is the one whose slug or
// name matches the folder's (its _subject.md name), or the one --into
// names, for a subject renamed on the site, which changes its slug. Sets
// whose slug or name the subject already has are skipped, so it's safe to
// run again. If the subject isn't there yet, it's created; if it's a draft,
// it's published, since students can only see a published set inside a
// published subject.
//
// Sets are added in file order, and their ids keep that order (the order
// students see), so new files should be numbered after the existing ones.

const args = process.argv.slice(2);
const write = args.includes("--write");
const [subjectSlug, ...prefixes] = args.filter((arg) => !arg.startsWith("--"));
// --into=<slug>: the subject's slug in the database, if it differs.
const into = args
  .find((arg) => arg.startsWith("--into="))
  ?.slice("--into=".length);

if (!subjectSlug) {
  console.error(
    "Name a subject folder: npm run import-sets -- project-deep-dive [03 04] [--write]",
  );
  process.exit(1);
}

if (!(await subjectFolders()).includes(subjectSlug)) {
  problems.push(`no folder docs/research/${subjectSlug}/`);
}
const subject = problems.length === 0 ? await parseSubject(subjectSlug) : null;
if (problems.length === 0 && !subject) {
  problems.push(`docs/research/${subjectSlug}/ has no set files`);
}

// Only the files named on the command line, if any.
const chosen =
  subject?.sets.filter(
    (set) =>
      prefixes.length === 0 ||
      prefixes.some((prefix) => set.file.startsWith(prefix)),
  ) ?? [];
for (const prefix of prefixes) {
  if (subject && !subject.sets.some((set) => set.file.startsWith(prefix))) {
    problems.push(`no set file in ${subjectSlug}/ starts with "${prefix}"`);
  }
}

if (problems.length > 0 || !subject) {
  console.error(
    `Nothing was imported. Fix these first:\n  ${problems.join("\n  ")}`,
  );
  await pool.end();
  process.exit(1);
}

const target = describeDatabase(env.databaseUrl);
const client = await pool.connect();

try {
  // One transaction: either everything is saved or nothing is.
  await client.query("BEGIN");

  // The content is credited to the first admin, who on Neon is you.
  const admin = await client.query<{ id: string }>(
    "SELECT id FROM users WHERE role = 'admin' ORDER BY id LIMIT 1",
  );
  if (admin.rows.length === 0) {
    throw new Error("No admin yet. Run `npm run create-admin` first.");
  }
  const adminId = admin.rows[0].id;

  // The subject: the one --into names, or the one with the folder's slug or
  // name. Created if missing, published if a draft.
  const found = await client.query<{
    id: string;
    slug: string;
    status: string;
  }>(
    into
      ? "SELECT id, slug, status FROM subjects WHERE slug = $1"
      : "SELECT id, slug, status FROM subjects WHERE slug = $1 OR lower(name) = lower($2)",
    into ? [into] : [subject.slug, subject.name],
  );
  if (into && found.rows.length === 0) {
    throw new Error(`No subject has the slug "${into}". Nothing was imported.`);
  }
  if (found.rows.length > 1) {
    throw new Error(
      `Two subjects match ${subject.slug}: ${found.rows.map((row) => row.slug).join(" and ")}. ` +
        "Pick one with --into=<slug>. Nothing was imported.",
    );
  }
  // Where the sets go, as the site names it.
  const dbSlug = found.rows[0]?.slug ?? subject.slug;
  let subjectId: string;
  if (found.rows.length === 0) {
    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO subjects (name, slug, description, status, created_by)
       VALUES ($1, $2, $3, 'published', $4)
       RETURNING id`,
      [subject.name, subject.slug, subject.description, adminId],
    );
    subjectId = rows[0].id;
    console.log(
      `  ${write ? "created" : "would create"}  ${subject.slug} (published)`,
    );
  } else {
    subjectId = found.rows[0].id;
    if (found.rows[0].status !== "published") {
      await client.query(
        "UPDATE subjects SET status = 'published' WHERE id = $1",
        [subjectId],
      );
      console.log(`  ${write ? "published" : "would publish"}  ${dbSlug}`);
    }
  }

  // A set is skipped if the subject already has its slug or its name.
  const existing = await client.query<{ slug: string; name: string }>(
    "SELECT slug, lower(name) AS name FROM sets WHERE subject_id = $1",
    [subjectId],
  );
  const takenSlugs = new Set(existing.rows.map((row) => row.slug));
  const takenNames = new Set(existing.rows.map((row) => row.name));

  let setCount = 0;
  let cardCount = 0;
  for (const set of chosen) {
    if (takenSlugs.has(set.slug) || takenNames.has(set.name.toLowerCase())) {
      console.log(`  skipped  ${set.file} (already in ${dbSlug})`);
      continue;
    }

    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO sets (subject_id, name, slug, description, status, created_by)
       VALUES ($1, $2, $3, $4, 'published', $5)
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

    setCount += 1;
    cardCount += set.cards.length;
    console.log(
      `  ${write ? "added" : "would add"}  ${set.file}: "${set.name}", ${set.cards.length} cards`,
    );
  }

  if (write) {
    await client.query("COMMIT");
    console.log(
      `Added ${setCount} sets and ${cardCount} cards to ${dbSlug} in ${target}, all published.`,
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
