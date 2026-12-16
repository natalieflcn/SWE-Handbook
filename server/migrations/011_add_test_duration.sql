-- Adds duration_ms to the score views: how long the whole test took, from
-- its start to the last question's grade. Unlike clock_ms, which only adds up
-- the question timers, it includes reading the answers and grading them.
-- It comes from times that were always saved, so it's right for old tests too.
--
-- CREATE OR REPLACE can only add columns at the end, so the rest of each view
-- is the same as in migration 009. DOUBLE PRECISION, because an INTEGER
-- overflows after 24 days, and pg returns a BIGINT as text.
CREATE OR REPLACE VIEW test_scores AS
SELECT test_sessions.id,
       test_sessions.user_id,
       test_sessions.set_id,
       test_sessions.subject_name,
       test_sessions.set_name,
       test_sessions.ended_at,
       COUNT(*)::int AS question_count,
       COUNT(*) FILTER (WHERE test_responses.expired)::int AS expired_count,
       COUNT(*) FILTER (WHERE test_responses.grade = 4)::int AS mastered_count,
       SUM(test_responses.clock_ms)::int AS clock_ms,
       ROUND(AVG(
         CASE WHEN test_responses.expired THEN 0
              ELSE 20 + 20 * test_responses.grade
         END
       ))::int AS score,
       ROUND(
         EXTRACT(EPOCH FROM test_sessions.ended_at - test_sessions.started_at)
         * 1000
       )::double precision AS duration_ms
FROM test_sessions
JOIN test_responses ON test_responses.test_session_id = test_sessions.id
GROUP BY test_sessions.id;

-- The * was expanded when the view was made, so it needs replacing too.
CREATE OR REPLACE VIEW latest_scores AS
SELECT DISTINCT ON (test_scores.user_id, test_scores.set_id) test_scores.*
FROM test_scores
JOIN sets ON sets.id = test_scores.set_id
JOIN subjects ON subjects.id = sets.subject_id
WHERE sets.status = 'published' AND subjects.status = 'published'
ORDER BY test_scores.user_id,
         test_scores.set_id,
         test_scores.ended_at DESC,
         test_scores.id DESC;
