# Set: PostgreSQL Querying and Performance
Description: Postgres query features (COALESCE, FILTER, CTEs, window functions, DISTINCT ON, JSONB, views), reading EXPLAIN, index types, text search, MVCC and backups.

Q: What does COALESCE do, and when would you use it?
A: COALESCE returns the first argument that isn't NULL, so it's how you give NULLs a default. COALESCE(nickname, name) shows a nickname if there is one, otherwise the name. It's common after a LEFT JOIN or aggregate: SUM(amount) over no rows returns NULL, not 0, so use COALESCE(SUM(o.amount), 0).

Q: How do you count rows that match different conditions in one query?
A: Use FILTER: SELECT COUNT(*) AS total, COUNT(*) FILTER (WHERE status = 'published') AS published FROM sets. Each count only includes rows matching its condition, so one query gives every number. The portable version is SUM(CASE WHEN ... THEN 1 ELSE 0 END).

Q: What is a CTE (WITH clause), and when would you use one?
A: A common table expression names a subquery at the top of a query, so you can read a complex query step by step: WITH recent AS (SELECT * FROM orders WHERE created_at > now() - interval '30 days') SELECT user_id, COUNT(*) FROM recent GROUP BY user_id. Use it to break a long query into named steps or to reuse the same subquery twice.

Q: What is a window function, and how is it different from GROUP BY?
A: GROUP BY collapses rows into one row per group. A window function computes a value across related rows but keeps every row. For example, SELECT name, score, RANK() OVER (ORDER BY score DESC) FROM players ranks each player without losing any.

Q: How would you get the most recent order for each user in Postgres?
A: Use DISTINCT ON: SELECT DISTINCT ON (user_id) * FROM orders ORDER BY user_id, created_at DESC. It keeps the first row for each user_id, and the ORDER BY decides which row that is. The portable version uses ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) and keeps row number 1.

Q: How do you query data inside a JSONB column?
A: -> returns a JSON value and ->> returns text: settings ->> 'theme' gives 'dark', and settings -> 'notifications' ->> 'email' goes one level deeper. Cast when needed, like (data ->> 'age')::int > 30. The @> operator checks whether the JSON contains a fragment: WHERE tags @> '["sql"]'. A GIN index speeds this up on large tables.

Q: What's the difference between a view and a materialized view?
A: A view is a saved query. It stores no data, so it always runs fresh against the tables. A materialized view stores the result like a table, so reading it is fast, but it's only as fresh as the last REFRESH MATERIALIZED VIEW.

Q: How do you find out why a Postgres query is slow?
A: Run EXPLAIN ANALYZE before the query. It shows the plan Postgres chose, with real times and row counts. Look for a Seq Scan (reading the whole table) on a big table where you expected an Index Scan. It really runs the query, so wrap an UPDATE or DELETE in BEGIN ... ROLLBACK.

Q: Which index types does Postgres offer, and when would you use each?
A: B-tree is the default and covers most cases: equality, ranges and sorting. GIN is for values with many items, like JSONB, arrays and full-text search. GiST is for geometric and range data, and BRIN is a tiny index for huge tables ordered by something like a timestamp. Hash handles only equality and is rarely needed.

Q: What are partial and expression indexes in Postgres?
A: A partial index covers only rows matching a WHERE clause: CREATE INDEX ON orders (created_at) WHERE status = 'pending' stays small. An expression index indexes a computed value: CREATE INDEX ON users (lower(email)). The query has to match the condition or expression, or the index is ignored.

Q: Why is WHERE name ILIKE '%term%' slow, and what are the alternatives?
A: With a wildcard at the start, a normal index can't help, because it's sorted from the first character, so Postgres scans every row. For substring search, use the pg_trgm extension with a GIN index. For searching words in longer text, use full-text search.

Q: How do you add an index to a large production table without blocking writes?
A: A plain CREATE INDEX blocks inserts, updates and deletes on the table until it finishes, which can mean minutes of failed requests on a big table. CREATE INDEX CONCURRENTLY builds the index while writes continue. It takes longer and can't run inside a transaction. On small tables, a normal CREATE INDEX is fine.

Q: How does Postgres let reads and writes happen at the same time?
A: Through MVCC (multi-version concurrency control). An UPDATE doesn't overwrite a row in place: it writes a new version and marks the old one as expired. Each transaction reads from a consistent snapshot, so readers don't block writers and writers don't block readers. Old row versions are cleaned up later by VACUUM, which runs automatically.

Q: How would you back up and restore a Postgres database?
A: pg_dump exports a database to a file, and pg_restore or psql loads it back. Managed providers like Neon and RDS take automatic backups and offer point-in-time recovery. Test restoring regularly, because a backup you've never restored isn't reliable.
