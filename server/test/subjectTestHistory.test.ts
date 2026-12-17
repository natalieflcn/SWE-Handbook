import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../app.ts";
import { pool } from "../config/db.ts";
import { resetDatabase } from "./db.ts";
import { loggedIn, publishedSet } from "./helpers.ts";

// A student's tests across a subject, for the Test History dialog on its Test
// page. Tests are saved through the API, so this covers the whole trip from a
// finished test to its row. 4 = 100%, 3 = 80%, 2 = 60%, 1 = 40%, expired = 0%.

const SUBJECT = "/api/v1/subjects/javascript";

let student: { id: string; cookie: string };

// The subject's sets are "Basics" and "Closures", with four cards each.
beforeEach(async () => {
  await resetDatabase();
  const { subjectId } = await publishedSet(4);
  await pool.query(
    `WITH new_set AS (
       INSERT INTO sets (subject_id, name, slug, description, status)
       VALUES ($1, 'Closures', 'closures', 'About it.', 'published')
       RETURNING id
     )
     INSERT INTO flashcards (set_id, question, answer)
     SELECT id, 'Q' || n, 'A.' FROM new_set, generate_series(1, 4) AS n`,
    [subjectId],
  );
  student = await loggedIn("student");
});

// Takes a test with one answer per grade given, and returns when it ended.
async function takeTest(
  slug: string,
  minutesAgo: number,
  grades: (number | "expired")[],
  { durationMs = 60_000, cookie = student.cookie } = {},
) {
  const cards = await pool.query<{ id: string }>(
    `SELECT flashcards.id FROM flashcards
     JOIN sets ON sets.id = flashcards.set_id
     WHERE sets.slug = $1 ORDER BY flashcards.id`,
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
      responses: grades.map((grade, i) => ({
        cardId: cards.rows[i].id,
        grade: grade === "expired" ? 1 : grade,
        expired: grade === "expired",
        clockMs: 1000,
      })),
    });
  expect(res.status).toBe(201);
  return endedAt.toISOString();
}

async function getHistory(page = 1) {
  const res = await request(app)
    .get(`${SUBJECT}/test-sessions?page=${page}`)
    .set("Cookie", student.cookie);
  expect(res.status).toBe(200);
  return { pagination: res.body.pagination, tests: res.body.data.data };
}

describe("GET /subjects/:subjectSlug/test-sessions", () => {
  it("works out a test's score, mastered count and time", async () => {
    // (100 + 80 + 60 + 0) / 4 = 60. An expired answer is stored as a 1, but
    // earns 0%, not 40%. The time is start to end, not the question timers.
    const endedAt = await takeTest("basics", 10, [4, 3, 2, "expired"], {
      durationMs: 95_000,
    });

    const { tests } = await getHistory();
    // toEqual, so a missing, renamed or extra field fails.
    expect(tests).toEqual([
      {
        id: expect.any(String),
        endedAt,
        setName: "Basics",
        setSlug: "basics",
        score: 60,
        change: null,
        masteredCount: 1,
        questionCount: 4,
        durationMs: 95_000,
      },
    ]);
  });

  it("compares each test with the previous one on the same set, newest first", async () => {
    await takeTest("basics", 50, [1]);
    await takeTest("closures", 40, [4]);
    await takeTest("basics", 30, [3]);
    await takeTest("closures", 20, [2]);
    await takeTest("basics", 10, [3]);

    const { tests } = await getHistory();
    expect(
      tests.map((t: { setName: string; score: number; change: number }) => [
        t.setName,
        t.score,
        t.change,
      ]),
    ).toEqual([
      ["Basics", 80, 0],
      ["Closures", 60, -40],
      ["Basics", 80, 40],
      ["Closures", 100, null],
      ["Basics", 40, null],
    ]);
  });

  it("has ten tests a page, and compares across pages", async () => {
    await takeTest("basics", 60, [1]); // the only one on page 2
    await takeTest("basics", 50, [4]); // the last on page 1
    for (let i = 9; i > 0; i--) await takeTest("closures", i, [3]);

    const first = await getHistory(1);
    expect(first.pagination).toEqual({
      page: 1,
      pageCount: 2,
      pageSize: 10,
      total: 11,
    });
    expect(first.tests).toHaveLength(10);
    expect(first.tests[9]).toMatchObject({ setName: "Basics", change: 60 });

    const second = await getHistory(2);
    expect(second.tests).toHaveLength(1);
    expect(second.tests[0]).toMatchObject({ score: 40, change: null });
  });

  it("leaves out other students, other subjects and draft sets", async () => {
    const other = await loggedIn("student");
    await takeTest("basics", 40, [1], { cookie: other.cookie });
    await takeTest("basics", 30, [4]);
    await takeTest("closures", 20, [4]);
    await pool.query(
      "UPDATE sets SET status = 'draft' WHERE slug = 'closures'",
    );

    const { tests, pagination } = await getHistory();
    expect(pagination.total).toBe(1);
    // Null, so it wasn't compared with the other student's test either.
    expect(tests).toMatchObject([{ setName: "Basics", change: null }]);

    // Moved to another subject, the set's tests go with it.
    await pool.query(
      `WITH css AS (
         INSERT INTO subjects (name, slug, description, status)
         VALUES ('CSS', 'css', 'About it.', 'published') RETURNING id
       )
       UPDATE sets SET subject_id = css.id FROM css WHERE sets.slug = 'basics'`,
    );
    expect((await getHistory()).tests).toEqual([]);
  });
});
