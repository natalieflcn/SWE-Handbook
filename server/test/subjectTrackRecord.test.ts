import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../app.ts";
import { pool } from "../config/db.ts";
import { resetDatabase } from "./db.ts";
import { loggedIn, publishedSet } from "./helpers.ts";

// A student's record across a subject, for its Test page. Tests are saved
// through the API, so this covers the whole trip from a finished test to the
// record. Each test here has one question: 4 = 100%, 3 = 80%, 2 = 60%, 1 = 40%.

const SUBJECT = "/api/v1/subjects/javascript";

let subjectId: string;
let student: { id: string; cookie: string };

beforeEach(async () => {
  await resetDatabase();
  ({ subjectId } = await publishedSet(1)); // the set "Basics"
  student = await loggedIn("student");
});

// Another set in the subject, with one card.
async function addSet(name: string) {
  const { rows } = await pool.query<{ id: string }>(
    `INSERT INTO sets (subject_id, name, slug, description, status)
     VALUES ($1, $2, $3, 'About it.', 'published') RETURNING id`,
    [subjectId, name, name.toLowerCase()],
  );
  await pool.query(
    "INSERT INTO flashcards (set_id, question, answer) VALUES ($1, 'Q?', 'A.')",
    [rows[0].id],
  );
}

// Takes a test on a set and returns when it ended.
async function takeTest(
  slug: string,
  minutesAgo: number,
  grade: number,
  durationMs = 30_000,
  { cookie } = student,
) {
  const cards = await pool.query<{ id: string }>(
    `SELECT flashcards.id FROM flashcards
     JOIN sets ON sets.id = flashcards.set_id WHERE sets.slug = $1`,
    [slug],
  );
  const endedAt = new Date(Date.now() - minutesAgo * 60_000);
  const res = await request(app)
    .post(`${SUBJECT}/sets/${slug}/test-sessions`)
    .set("Cookie", cookie)
    .send({
      timerSeconds: 30,
      startedAt: new Date(endedAt.getTime() - durationMs).toISOString(),
      endedAt: endedAt.toISOString(),
      responses: [{ cardId: cards.rows[0].id, grade, expired: false, clockMs: 1000 }],
    });
  expect(res.status).toBe(201);
  return endedAt.toISOString();
}

async function getRecord() {
  const res = await request(app)
    .get(`${SUBJECT}/track-record`)
    .set("Cookie", student.cookie);
  expect(res.status).toBe(200);
  return res.body.data.data;
}

// The subject's best and worst set on the Dashboard.
async function getDashboardSets() {
  const res = await request(app)
    .get("/api/v1/me/dashboard")
    .set("Cookie", student.cookie);
  const [subject] = res.body.data.data.subjects;
  return { bestSet: subject.best.name, worstSet: subject.weakest.name };
}

describe("GET /subjects/:subjectSlug/track-record", () => {
  it("sends every field the page shows, from each set's latest test", async () => {
    await addSet("Closures");
    await addSet("Promises");
    await takeTest("basics", 50, 1); // replaced by the retake
    await takeTest("basics", 40, 4);
    const last = await takeTest("closures", 30, 2);

    // toEqual, so a missing, renamed or extra field fails.
    expect(await getRecord()).toEqual({
      average: 80,
      lastTakenAt: last,
      testsTaken: 3,
      bestSet: "Basics",
      worstSet: "Closures",
      setsNotStarted: 1,
    });
  });

  it("is null before the first test, whatever other students did", async () => {
    await takeTest("basics", 10, 4, 30_000, await loggedIn("student"));
    expect(await getRecord()).toBeNull();
  });

  it("has no worst set while only one has been tested", async () => {
    await addSet("Closures");
    await takeTest("basics", 10, 1);
    expect(await getRecord()).toMatchObject({
      bestSet: "Basics",
      worstSet: null,
    });
  });

  it("leaves out draft sets and other subjects", async () => {
    await addSet("Closures");
    await addSet("Hidden");
    await takeTest("basics", 30, 4);
    await takeTest("hidden", 10, 1);
    await pool.query("UPDATE sets SET status = 'draft' WHERE slug = 'hidden'");
    await pool.query(
      `WITH css AS (
         INSERT INTO subjects (name, slug, description, status)
         VALUES ('CSS', 'css', 'About it.', 'published') RETURNING id
       )
       INSERT INTO sets (subject_id, name, slug, description, status)
       SELECT id, 'Grid', 'grid', 'About it.', 'published' FROM css`,
    );

    expect(await getRecord()).toMatchObject({
      average: 100,
      testsTaken: 1,
      worstSet: null,
      setsNotStarted: 1,
    });
  });

  it("is a 404 for a subject that doesn't exist or is a draft", async () => {
    const get = (slug: string) =>
      request(app)
        .get(`/api/v1/subjects/${slug}/track-record`)
        .set("Cookie", student.cookie);
    expect((await get("nope")).status).toBe(404);
    await pool.query("UPDATE subjects SET status = 'draft'");
    expect((await get("javascript")).status).toBe(404);
  });
});

describe("best and worst set, on the subject page and the Dashboard", () => {
  beforeEach(async () => {
    await addSet("Closures");
    await addSet("Promises");
    await addSet("Scope");
  });

  it("splits equal scores by time: fastest is best, slowest is worst", async () => {
    await takeTest("basics", 40, 4, 9000);
    await takeTest("closures", 30, 4, 3000);
    await takeTest("promises", 20, 2, 2000);
    await takeTest("scope", 10, 2, 8000);

    const expected = { bestSet: "Closures", worstSet: "Scope" };
    expect(await getRecord()).toMatchObject(expected);
    expect(await getDashboardSets()).toEqual(expected);
  });

  it("puts the score before the time", async () => {
    await takeTest("basics", 40, 3, 1000);
    await takeTest("closures", 30, 4, 29_000);
    await takeTest("promises", 20, 1, 1000);
    await takeTest("scope", 10, 2, 29_000);

    const expected = { bestSet: "Closures", worstSet: "Promises" };
    expect(await getRecord()).toMatchObject(expected);
    expect(await getDashboardSets()).toEqual(expected);
  });

  it("takes the first in study order if the times tie too, never one set as both", async () => {
    // Tested in reverse, so the order isn't the order of the tests.
    await takeTest("scope", 40, 3);
    await takeTest("promises", 30, 3);
    await takeTest("closures", 20, 3);
    await takeTest("basics", 10, 3);

    const expected = { bestSet: "Basics", worstSet: "Closures" };
    expect(await getRecord()).toMatchObject(expected);
    expect(await getDashboardSets()).toEqual(expected);
  });
});
