import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

// Reads and checks the card sets in docs/research/, for the import scripts
// (importContent.ts and importSets.ts).
//
// docs/research/<subject-slug>/ holds _subject.md ("# Subject: <name>",
// "Description: <text>") and numbered set files like 03-array-methods.md
// ("# Set: <name>", "Description: <text>", then Q:/A: pairs, one line each,
// with blank lines between cards).

export const RESEARCH_DIR = path.resolve(
  import.meta.dirname,
  "../../docs/research",
);

// The same limits as the tables and the admin forms.
export const LIMITS = {
  name: 60,
  description: 200,
  question: 300,
  answer: 1000,
  cardsPerSet: 30,
};

export interface Card {
  question: string;
  answer: string;
}

export interface ParsedSet {
  file: string;
  name: string;
  slug: string;
  description: string;
  cards: Card[];
}

export interface ParsedSubject {
  name: string;
  slug: string;
  description: string;
  sets: ParsedSet[];
}

// Postgres counts characters, not JavaScript's UTF-16 units.
const length = (text: string) => [...text].length;

// Every problem found, so one run lists them all instead of stopping at the
// first. The scripts import nothing while this has anything in it.
export const problems: string[] = [];

function check(where: string, label: string, text: string, max: number) {
  if (text.trim() === "") problems.push(`${where}: ${label} is empty`);
  else if (length(text) > max) {
    problems.push(
      `${where}: ${label} is ${length(text)} characters (max ${max})`,
    );
  }
}

// The subject folders in docs/research/, A–Z.
export async function subjectFolders(): Promise<string[]> {
  return (await readdir(RESEARCH_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

// A subject and all its sets, in file order. Null for an empty folder.
export async function parseSubject(
  slug: string,
): Promise<ParsedSubject | null> {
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
    if (seen.has(key)) {
      problems.push(`${slug}: two sets are named "${set.name}"`);
    }
    seen.add(key);
  }

  return { name, slug, description, sets };
}

async function parseSet(subjectSlug: string, file: string): Promise<ParsedSet> {
  const where = `${subjectSlug}/${file}`;
  const lines = (
    await readFile(path.join(RESEARCH_DIR, subjectSlug, file), "utf8")
  )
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
    else if (line.startsWith("Description: ")) {
      description = line.slice(13).trim();
    } else if (line.startsWith("Q: ")) {
      if (question !== null) {
        problems.push(`${at}: question with no answer before it`);
      }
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
  if (question !== null) {
    problems.push(`${where}: the last question has no answer`);
  }

  check(where, "set name", name, LIMITS.name);
  check(where, "set description", description, LIMITS.description);
  if (cards.length === 0) problems.push(`${where}: no cards`);
  if (cards.length > LIMITS.cardsPerSet) {
    problems.push(
      `${where}: ${cards.length} cards (max ${LIMITS.cardsPerSet})`,
    );
  }

  // "03-array-methods.md" → "array-methods"
  const slug = file.replace(/^\d+-/, "").replace(/\.md$/, "");
  return { file, name, slug, description, cards };
}

// Which database a script is about to change, without the password.
export function describeDatabase(databaseUrl: string): string {
  const url = new URL(databaseUrl);
  return `"${url.pathname.slice(1)}" on ${url.hostname}`;
}
