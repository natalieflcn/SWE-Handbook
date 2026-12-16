import { pool } from "../config/db.ts";

// ---- A student's Dashboard --------------------------------------------

// A student's record on one set. Dates, the score and the time are null if
// they've never tested or studied it.
export interface SetScore {
  subjectId: string;
  subjectSlug: string;
  subjectName: string;
  setId: string;
  setSlug: string;
  name: string;
  score: number | null;
  // How long the latest test took, from the start to the last grade.
  durationMs: number | null;
  attempts: number;
  // Questions graded 4 in the latest test.
  mastered: number;
  lastTestedAt: Date | null;
  lastStudiedAt: Date | null;
}

// Every published set, or one subject's, tested or not. The SELECTs inside the SELECT work
// out one value for each set. Subjects A–Z, and each subject's sets in the order
// they were added, as on the Study pages.
export async function getSetScores(
  userId: string,
  subjectId: string | null = null,
): Promise<SetScore[]> {
  const { rows } = await pool.query<SetScore>(
    `SELECT subjects.id AS "subjectId",
            subjects.slug AS "subjectSlug",
            subjects.name AS "subjectName",
            sets.id AS "setId",
            sets.slug AS "setSlug",
            sets.name,
            latest_scores.score,
            latest_scores.duration_ms AS "durationMs",
            (SELECT COUNT(*)::int
             FROM test_sessions
             WHERE user_id = $1 AND set_id = sets.id) AS attempts,
            COALESCE(latest_scores.mastered_count, 0) AS mastered,
            latest_scores.ended_at AS "lastTestedAt",
            (SELECT MAX(ended_at)
             FROM study_sessions
             WHERE user_id = $1 AND set_id = sets.id) AS "lastStudiedAt"
     FROM sets
     JOIN subjects ON subjects.id = sets.subject_id
     LEFT JOIN latest_scores
       ON latest_scores.set_id = sets.id AND latest_scores.user_id = $1
     WHERE sets.status = 'published' AND subjects.status = 'published'
       AND ($2::bigint IS NULL OR subjects.id = $2)
     ORDER BY subjects.name, sets.id`,
    [userId, subjectId],
  );
  return rows;
}

export interface TestTotals {
  testsTaken: number;
  questionsAnswered: number;
}

// Every test, including on sets that were deleted since.
export async function getTestTotals(userId: string): Promise<TestTotals> {
  const { rows } = await pool.query<TestTotals>(
    `SELECT COUNT(*)::int AS "testsTaken",
            COALESCE(SUM(question_count), 0)::int AS "questionsAnswered"
     FROM test_scores
     WHERE user_id = $1`,
    [userId],
  );
  return rows[0];
}

// When each test and study session ended. The frontend turns these into
// the calendars and streaks, because it knows the student's time zone.
export async function getActivityTimes(userId: string) {
  const [tests, study] = await Promise.all([
    pool.query<{ endedAt: Date }>(
      `SELECT ended_at AS "endedAt" FROM test_sessions
       WHERE user_id = $1 ORDER BY ended_at`,
      [userId],
    ),
    pool.query<{ endedAt: Date }>(
      `SELECT ended_at AS "endedAt" FROM study_sessions
       WHERE user_id = $1 ORDER BY ended_at`,
      [userId],
    ),
  ]);
  return {
    testTimes: tests.rows.map((row) => row.endedAt),
    studyTimes: study.rows.map((row) => row.endedAt),
  };
}
