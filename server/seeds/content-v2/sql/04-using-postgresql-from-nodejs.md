# Set: Using PostgreSQL from Node.js
Description: Querying Postgres with node-postgres: transactions, RETURNING, upserts, constraint errors, safe dynamic queries, type conversions, bulk inserts, hosted connections and tests.

Q: How do you run a query against PostgreSQL from Node.js with the pg library?
A: Create one Pool at startup: const pool = new Pool({ connectionString: process.env.DATABASE_URL }). Then run const { rows } = await pool.query('SELECT id, name FROM users WHERE id = $1', [id]). Values go in the array, never into the SQL string.

Q: How do you run a transaction with node-postgres?
A: Check out one client from the pool, because a transaction must stay on one connection: const client = await pool.connect(). Then try { await client.query('BEGIN'); ...queries on client...; await client.query('COMMIT') } catch (err) { await client.query('ROLLBACK'); throw err } finally { client.release() }. Always release the client, or the pool runs out.

Q: What does RETURNING do, and why is it useful in an API?
A: RETURNING makes INSERT, UPDATE or DELETE send back the affected rows, so you don't need a second SELECT. INSERT INTO cards (question, answer) VALUES ($1, $2) RETURNING * gives you the new row with its generated id. For an UPDATE, an empty result means no row matched, so return 404.

Q: What is an upsert, and how do you write one in Postgres?
A: An upsert inserts a row, or updates it if it already exists, in one statement: INSERT INTO progress (user_id, card_id, box) VALUES ($1, $2, $3) ON CONFLICT (user_id, card_id) DO UPDATE SET box = EXCLUDED.box. EXCLUDED is the row you tried to insert. ON CONFLICT DO NOTHING skips duplicates instead.

Q: How should your API respond when an INSERT violates a unique constraint?
A: Let the database enforce it, then catch the error. In node-postgres, err.code === '23505' means a unique violation, so return 409 Conflict with a message like "That email is already registered". Never send the raw database error to the client.

Q: What can't you pass as a $1 parameter, and how do you handle a dynamic ORDER BY safely?
A: Parameters only stand in for values, not column names or sort direction, so ORDER BY $1 doesn't work. Use an allowlist instead: const sortColumns = { name: 'name', newest: 'created_at' }, and build the SQL from sortColumns[req.query.sort] ?? 'created_at'. Never concatenate user input.

Q: What type surprises can you hit when reading Postgres results in Node?
A: The main catch is that bigint and numeric come back as strings, because JavaScript numbers can't hold every value exactly. COUNT(*) returns bigint, so a count arrives as '42'. Cast in SQL (COUNT(*)::int) or convert with Number(). Also, timestamptz becomes a JavaScript Date, and json and jsonb arrive already parsed.

Q: How do you map snake_case columns to camelCase in JavaScript?
A: The simplest fix is aliasing in SQL: SELECT created_at AS "createdAt"; the quotes keep the capital letter. Another option is a small function that maps every row, or an ORM that does it for you. Pick one and use it consistently.

Q: How do you query with a list of ids using node-postgres?
A: Pass a JavaScript array as one parameter and use ANY: SELECT * FROM cards WHERE id = ANY($1::int[]), with [ids]. This is simpler and safer than building IN ($1, $2, $3) with one placeholder per id, and the query text stays the same whatever the list length. It's also how you avoid N+1 queries: fetch all related rows in one query.

Q: How would you insert many rows efficiently?
A: Avoid looping over single INSERTs, which costs one round trip per row. Send one statement instead: a multi-row VALUES list, VALUES ($1, $2), ($3, $4), or arrays with unnest: INSERT INTO cards (question, answer) SELECT * FROM unnest($1::text[], $2::text[]), one array per column. Wrap it in a transaction so a failure leaves nothing half-inserted.

Q: How should you structure database code in an Express app?
A: Put the pool in one module, like db.js, so the whole app shares it. Keep SQL in a data-access layer with functions like getSetBySlug(slug), instead of writing SQL inside route handlers. Routes handle HTTP and call those functions.

Q: What's in a Postgres connection string, and why do hosted databases need SSL?
A: A connection string looks like postgresql://user:password@host:5432/dbname?sslmode=require: user and password, host and port (5432 is the default), the database name, and options. Keep it in an environment variable like DATABASE_URL, never in code. Hosted databases are reached over the internet, so they require SSL/TLS to encrypt the connection.

Q: Why might you get "too many connections" errors from a hosted Postgres, and how do you fix it?
A: Postgres caps connections, and small hosted plans have low limits. Each app instance has its own pool, so many instances or serverless functions add up fast, and clients that are never released make it worse. Fix it with one pool per process, always releasing clients, and a pooled connection string.

Q: How do you handle pool errors and close the pool when the server shuts down?
A: Add pool.on('error', handler) to log errors from idle clients, like the database restarting; without a listener, that error can crash the Node process. On shutdown, stop accepting requests, let in-flight ones finish, then await pool.end() to close every connection cleanly. In tests, call pool.end() in an afterAll hook so the test runner can exit.

Q: How do you avoid a race condition when two requests update the same row at once?
A: Make the update atomic in the database instead of reading, changing in JavaScript, then writing back: UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0 RETURNING stock. If no row comes back, it was sold out. For read-then-write logic, use a transaction with SELECT ... FOR UPDATE.

Q: How would you set up a Postgres database for API tests?
A: Use a separate test database, chosen by an environment variable, so tests never touch real data. Run your migrations on it first, and reset data between tests, for example with TRUNCATE ... RESTART IDENTITY CASCADE. Close the pool when the run finishes.
