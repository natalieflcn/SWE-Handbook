# sql: before and after

88 answers changed, 0 left as they were (not listed).

## SQL Syntax Basics (01-sql-syntax-basics.md)

**What are the main categories of SQL statements?**

- Before: DDL (data definition language) defines structure: CREATE, ALTER and DROP for tables, indexes and databases. DML (data manipulation language) changes data: INSERT, UPDATE and DELETE. Reading with SELECT is sometimes called DQL (data query language), though many people group it with DML. DCL (data control language) manages permissions with GRANT and REVOKE, and transaction control uses BEGIN, COMMIT and ROLLBACK. SQL keywords aren't case-sensitive, but writing them in capitals keeps queries readable.
- After: DDL (data definition) defines structure: CREATE, ALTER, DROP. DML (data manipulation) changes data: INSERT, UPDATE, DELETE. SELECT reads data, and some people call that DQL. DCL (data control) handles permissions with GRANT and REVOKE. Transaction control is BEGIN, COMMIT and ROLLBACK.

**How do you retrieve data from a table?**

- Before: Use SELECT with the columns you want and FROM with the table: SELECT name, email FROM users; SELECT * returns every column, which is fine for exploring but wasteful in app code. You can rename output with an alias, SELECT name AS full_name, and compute values, SELECT price * quantity AS line_total. Every SELECT returns a result set, a table of rows, even when it's one row or none. Without ORDER BY, rows come back in no guaranteed order.
- After: Use SELECT with the columns you want and FROM with the table: SELECT name, email FROM users; SELECT * returns every column, which is fine for exploring but wasteful in app code. You can rename output with an alias, like SELECT price * quantity AS line_total. Without ORDER BY, rows come back in no guaranteed order.

**How would you write a SQL query that selects, filters, sorts and limits rows?**

- Before: SELECT name, email FROM users WHERE age > 18 ORDER BY name ASC LIMIT 10; The clauses read in that order, but the database runs FROM and WHERE first, then sorts, then applies LIMIT. Name the columns you need instead of SELECT *, so you send less data. Without ORDER BY, the order of rows is not guaranteed, so a LIMIT without it returns an arbitrary set.
- After: SELECT name, email FROM users WHERE age > 18 ORDER BY name ASC LIMIT 10; Name the columns you need instead of SELECT *. Without ORDER BY, LIMIT returns an arbitrary set of rows.

**How do you filter rows with conditions?**

- Before: Use WHERE with comparison operators: = equal, <> or != not equal, and <, >, <=, >=. Combine conditions with AND, OR and NOT: SELECT * FROM products WHERE price < 20 AND (category = 'books' OR category = 'games'); Use parentheses whenever you mix AND and OR, because AND binds tighter, and without them the query may not mean what you intended. Text and dates go in single quotes. WHERE works the same way in SELECT, UPDATE and DELETE.
- After: Use WHERE with comparison operators: =, <> (not equal), <, >, <=, >=. Combine conditions with AND, OR and NOT: SELECT * FROM products WHERE price < 20 AND (category = 'books' OR category = 'games'); Use parentheses when you mix AND and OR, because AND binds tighter. Text goes in single quotes.

**How do you filter by a list of values or a range?**

- Before: IN matches any value in a list: WHERE status IN ('pending', 'shipped'), which is shorter than several ORs. NOT IN excludes them, but beware: if the list contains a NULL, NOT IN matches nothing. BETWEEN matches a range and includes both ends: WHERE price BETWEEN 10 AND 20 means price >= 10 AND price <= 20. For timestamps, prefer an explicit half-open range, WHERE created_at >= '2026-01-01' AND created_at < '2026-02-01', so you don't miss times later on the last day.
- After: IN matches any value in a list: WHERE status IN ('pending', 'shipped'), which is shorter than several ORs. BETWEEN matches a range and includes both ends: WHERE price BETWEEN 10 AND 20. NOT IN excludes a list, but if the list contains a NULL it matches nothing.

**How do you search for text that matches a pattern?**

- Before: Use LIKE with wildcards: % matches any number of characters and _ matches exactly one. WHERE name LIKE 'An%' finds names starting with An, LIKE '%son' finds names ending in son, and LIKE '%an%' finds names containing an. LIKE is case-sensitive in Postgres; ILIKE is the case-insensitive version, or compare lower(name) LIKE lower($1). A pattern starting with % can't use a normal index, so on big tables it's slow. In app code, pass the pattern as a parameter, like '%' + term + '%'.
- After: Use LIKE with wildcards: % matches any number of characters and _ matches exactly one. WHERE name LIKE 'An%' finds names starting with An, and LIKE '%an%' finds names containing an. LIKE is case-sensitive in Postgres; ILIKE ignores case. A pattern starting with % can't use a normal index, so it's slow on big tables.

**Why does column = NULL never match anything in SQL, and what should you use instead?**

- Before: NULL means unknown, and comparing anything to an unknown value gives unknown, not true, so the row is never returned. That is true even for NULL = NULL. Use IS NULL or IS NOT NULL instead. The same logic means NULL values are skipped by most aggregates and by comparisons like column <> 5, so a row with a NULL there won't be returned either. IS DISTINCT FROM in PostgreSQL treats NULL as an ordinary value when you need that.
- After: NULL means unknown, and comparing anything to an unknown gives unknown, not true, so the row is never returned. That's true even for NULL = NULL. Use IS NULL or IS NOT NULL instead. Also, a row with a NULL won't match comparisons like column <> 5 either.

**How do you sort results by more than one column?**

- Before: List the columns in ORDER BY, each with its own direction: ORDER BY last_name ASC, first_name ASC sorts by last name, then breaks ties by first name. ORDER BY created_at DESC puts the newest first. ASC is the default. In Postgres, NULLs sort last in ascending order and first in descending order; override that with NULLS FIRST or NULLS LAST. For pagination, add a unique column like id as the final tiebreaker, so rows with equal values always come back in the same order.
- After: List the columns in ORDER BY, each with its own direction: ORDER BY last_name ASC, first_name ASC sorts by last name, then breaks ties by first name. ORDER BY created_at DESC puts the newest first. ASC is the default. For pagination, add a unique column like id last, so equal rows always come back in the same order.

**How do you remove duplicate values from query results?**

- Before: SELECT DISTINCT city FROM users returns each city once. With several columns, DISTINCT applies to the combination: SELECT DISTINCT city, country returns each unique pair. To count unique values, use COUNT(DISTINCT city). DISTINCT only changes the output; it doesn't remove anything from the table. If you find yourself adding DISTINCT to hide duplicate rows from a join, check the join first, because it usually means it's matching more rows than you expected.
- After: SELECT DISTINCT city FROM users returns each city once. With several columns, DISTINCT applies to the combination. To count unique values, use COUNT(DISTINCT city). DISTINCT only changes the output, not the table. If you add it just to hide duplicates from a join, check the join first, because it's probably matching too many rows.

**In what order are a query's clauses written, and in what order does the database run them?**

- Before: You write SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. The database logically runs FROM and JOIN first to build the rows, then WHERE filters them, GROUP BY groups them, HAVING filters the groups, SELECT computes the output columns, ORDER BY sorts and LIMIT cuts. That explains common errors: you can't use a SELECT alias in WHERE, because WHERE runs before SELECT, but you can use it in ORDER BY, which runs after. It's also why aggregates go in HAVING, not WHERE.
- After: You write SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. The database runs FROM and JOIN first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT. That's why you can't use a SELECT alias in WHERE, because WHERE runs before SELECT, but you can in ORDER BY. It's also why aggregates go in HAVING, not WHERE.

**What are aggregate functions and GROUP BY used for?**

- Before: Aggregate functions (COUNT, SUM, AVG, MIN, MAX) compute one value from many rows. GROUP BY splits the rows into groups first, so you get one result per group. For example, SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent FROM orders GROUP BY customer_id returns one row per customer. Every selected column must either be in GROUP BY or be inside an aggregate. WHERE filters rows before grouping and HAVING filters the groups afterward.
- After: Aggregate functions (COUNT, SUM, AVG, MIN, MAX) compute one value from many rows. GROUP BY gives one result per group: SELECT customer_id, COUNT(*) AS orders FROM orders GROUP BY customer_id. WHERE filters rows before grouping and HAVING filters the groups afterward.

**What's the difference between COUNT(*), COUNT(column) and COUNT(DISTINCT column)?**

- Before: COUNT(*) counts rows, whatever they contain. COUNT(phone) counts only rows where phone isn't NULL, so it can be smaller. COUNT(DISTINCT phone) counts the different non-NULL values. For example, in an orders table, COUNT(*) is the number of orders and COUNT(DISTINCT user_id) is the number of customers who ordered. Other aggregates also skip NULLs: AVG(rating) averages only the rows that have a rating. Over zero rows, COUNT returns 0, but SUM and AVG return NULL.
- After: COUNT(*) counts rows, whatever they contain. COUNT(phone) counts only rows where phone isn't NULL. COUNT(DISTINCT phone) counts the different non-NULL values. For example, COUNT(*) on an orders table is the number of orders, and COUNT(DISTINCT user_id) is the number of customers who ordered.

**How would you find duplicate rows in a table using SQL?**

- Before: Group by the columns that define a duplicate and keep only the groups with more than one row: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1. HAVING is needed because the count only exists after grouping. To see the full duplicate rows, join that result back to the table or use ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) and keep rows numbered above 1. To prevent duplicates in future, add a unique constraint.
- After: Group by the columns that define a duplicate and keep only groups with more than one row: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1. HAVING is needed because the count only exists after grouping. To prevent duplicates in future, add a unique constraint.

**How do you write a join between tables?**

- Before: Name the second table after JOIN and say how rows match with ON: SELECT o.id, o.total, u.name FROM orders o JOIN users u ON u.id = o.user_id; The short names o and u are table aliases, which keep the query readable and tell the database which table each column comes from. JOIN on its own means INNER JOIN. For a third table, add another JOIN: JOIN products p ON p.id = o.product_id. Join on the key columns, usually a foreign key to a primary key.
- After: Name the second table after JOIN and say how rows match with ON: SELECT o.id, o.total, u.name FROM orders o JOIN users u ON u.id = o.user_id; The short names o and u are table aliases. JOIN on its own means INNER JOIN. For a third table, add another JOIN. You usually join a foreign key to a primary key.

**How do you use a subquery?**

- Before: A subquery is a SELECT inside another query, in parentheses. In WHERE: SELECT * FROM users WHERE id IN (SELECT user_id FROM orders WHERE total > 100) finds users with a big order. As a single value: SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products). With EXISTS, it checks whether any matching row exists: WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id). A subquery in FROM must be given an alias. Many subqueries can also be written as joins; pick whichever reads more clearly.
- After: A subquery is a SELECT inside another query, in parentheses. For example, SELECT * FROM users WHERE id IN (SELECT user_id FROM orders WHERE total > 100) finds users with a big order. Many subqueries can also be written as joins.

**How do you combine the results of two queries into one list?**

- Before: Use UNION: SELECT email FROM customers UNION SELECT email FROM newsletter_subscribers returns one combined list with duplicates removed. UNION ALL keeps duplicates and is faster, because it skips the duplicate check, so use it when you know the results don't overlap or duplicates are fine. Both queries must return the same number of columns with compatible types, and the column names come from the first query. INTERSECT returns rows in both results and EXCEPT returns rows in the first but not the second.
- After: Use UNION: SELECT email FROM customers UNION SELECT email FROM newsletter_subscribers returns one combined list with duplicates removed. UNION ALL keeps duplicates and is faster. Both queries must return the same number of columns with compatible types.

**How do you write if/else logic in a SQL query?**

- Before: Use a CASE expression: SELECT name, CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END AS grade FROM students; The conditions are checked in order and the first true one wins; without ELSE, unmatched rows get NULL. CASE works anywhere a value can go: in SELECT, ORDER BY to sort in a custom order, or inside an aggregate to count conditionally, as in SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END).
- After: Use a CASE expression: SELECT name, CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END AS grade FROM students; The first true condition wins, and without ELSE unmatched rows get NULL.

**Which string functions do you use most in SQL?**

- Before: Joining text: first_name || ' ' || last_name, or concat(first_name, ' ', last_name), which treats NULL as empty instead of making the whole result NULL. Case: lower(email) and upper(code). Length: length(name). Cleaning: trim(name) removes surrounding spaces. Extracting: substring(phone from 1 for 3) or left(name, 1) for an initial. Replacing: replace(slug, '-', ' '). These are mostly used in SELECT for display, or in WHERE for comparisons like lower(email) = lower($1).
- After: Joining text: first_name || ' ' || last_name, or concat(first_name, ' ', last_name). Case: lower(email) and upper(code). Length: length(name). Cleaning: trim(name) removes surrounding spaces. Replacing: replace(slug, '-', ' '). A common use is a case-insensitive comparison like lower(email) = lower($1).

**How do you work with dates and times in SQL?**

- Before: now() gives the current timestamp, and current_date today's date. Add or subtract intervals: WHERE created_at > now() - interval '7 days' finds the last week. date_trunc('month', created_at) rounds down to the start of the month, which is how you group by month. EXTRACT(year FROM created_at) pulls out one part. Subtracting two timestamps gives an interval, and subtracting two dates gives a number of days. Store moments as timestamptz, and format dates for display in the app, not in SQL.
- After: now() gives the current timestamp. You can add or subtract intervals: WHERE created_at > now() - interval '7 days' finds the last week. date_trunc('month', created_at) rounds down to the start of the month, which is how you group by month. EXTRACT(year FROM created_at) pulls out one part. Store moments as timestamptz.

**How do you convert a value from one type to another?**

- Before: The standard way is CAST(value AS type), like CAST('42' AS integer). Postgres also has the shorter :: syntax: '42'::integer, created_at::date or COUNT(*)::int. Casting fails with an error if the value can't convert, such as 'abc'::integer. Common uses are turning text from JSON into numbers or dates, casting a bigint COUNT to int so Node receives a number instead of a string, and comparing a timestamp by its date only.
- After: Use CAST(value AS type), like CAST('42' AS integer), or Postgres's shorter :: syntax: '42'::integer. It fails with an error if the value can't convert, such as 'abc'::integer. A common use is COUNT(*)::int, so Node receives a number instead of a string.

**How do you add data to a table?**

- Before: Use INSERT INTO with the column list and matching values: INSERT INTO users (email, name) VALUES ('ana@example.com', 'Ana'); Columns you leave out get their DEFAULT or NULL, which is how id and created_at fill themselves. Insert several rows at once with comma-separated groups: VALUES ('a@x.com', 'A'), ('b@x.com', 'B'); In Postgres, add RETURNING id to get the generated id back. Always list the columns explicitly, so the insert keeps working if the table gains a column. Text values use single quotes; double quotes are for identifiers.
- After: Use INSERT INTO with the columns and matching values: INSERT INTO users (email, name) VALUES ('ana@example.com', 'Ana'); Columns you leave out get their DEFAULT. In Postgres, add RETURNING id to get the new id back.

**How do you copy the results of a query into a table?**

- Before: Combine INSERT with a SELECT instead of VALUES: INSERT INTO archived_orders (id, user_id, total) SELECT id, user_id, total FROM orders WHERE created_at < '2025-01-01'; The SELECT's columns must line up with the insert's column list in order and type. To create a brand-new table from a query, use CREATE TABLE recent_orders AS SELECT ...; which copies the data but not constraints or indexes. This is handy for archiving, backfills and one-off data fixes.
- After: Use INSERT with a SELECT instead of VALUES: INSERT INTO archived_orders (id, user_id, total) SELECT id, user_id, total FROM orders WHERE created_at < '2025-01-01'; The selected columns must line up with the column list. It's handy for archiving.

**How do you change existing data?**

- Before: Use UPDATE with SET and a WHERE clause: UPDATE users SET name = 'Ana Lopez', updated_at = now() WHERE id = 7; Several columns are separated by commas, and a value can use the current one: UPDATE products SET stock = stock - 1 WHERE id = 3; Without WHERE, every row in the table is updated, which is the classic disaster. Before a risky update, run a SELECT with the same WHERE to see which rows it will touch, or do it inside a transaction so you can roll back.
- After: Use UPDATE with SET and a WHERE clause: UPDATE users SET name = 'Ana Lopez', updated_at = now() WHERE id = 7; Without WHERE, every row is updated, which is the classic disaster. Test the WHERE with a SELECT first.

**How do you delete data from a table?**

- Before: DELETE FROM users WHERE id = 7; removes the rows matching the WHERE clause. As with UPDATE, forgetting WHERE deletes every row, so check with a SELECT first or run it in a transaction. If other tables reference the row through a foreign key, the delete either fails or cascades, depending on the foreign key's ON DELETE rule. To remove all rows quickly, use TRUNCATE, and to remove the table itself, DROP TABLE. Many apps soft delete instead, by setting a deleted_at column.
- After: DELETE FROM users WHERE id = 7; removes the matching rows. Forgetting WHERE deletes every row, so check with a SELECT first. TRUNCATE empties a table quickly, and DROP TABLE removes the table itself.

**How do you create a new database?**

- Before: CREATE DATABASE handbook; creates an empty database, and DROP DATABASE handbook; deletes it with everything inside, so be careful. In psql, you then switch to it with \c handbook, or point your app's connection string at it. You can't create a database inside a transaction, and with hosted providers like Neon or Supabase you usually create databases from their dashboard instead. Each environment (development, test, production) normally gets its own database.
- After: CREATE DATABASE handbook; creates an empty database, and DROP DATABASE handbook; deletes it with everything inside, so be careful. In psql, switch to it with \c handbook, or point your app's connection string at it. Each environment (development, test, production) normally gets its own database.

**How do you create a table?**

- Before: Use CREATE TABLE with each column's name, type and constraints: CREATE TABLE users (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text NOT NULL UNIQUE, name text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()); The primary key identifies each row, NOT NULL makes a column required, UNIQUE forbids duplicates and DEFAULT fills a value when none is given. Add IF NOT EXISTS to skip creating a table that already exists. In a real project, schema changes like this go in a migration file.
- After: Use CREATE TABLE with each column's name, type and constraints: CREATE TABLE users (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text NOT NULL UNIQUE, created_at timestamptz NOT NULL DEFAULT now()); The primary key identifies each row, NOT NULL makes a column required and UNIQUE forbids duplicates.

**How do you link two tables with a foreign key?**

- Before: Add a column that references the other table's primary key: CREATE TABLE orders (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE, total numeric(10, 2) NOT NULL); Now every order must point at an existing user, and the database rejects an order with a made-up user_id. ON DELETE decides what happens to the orders if the user is deleted. Index the foreign key column too, CREATE INDEX ON orders (user_id), since Postgres doesn't do it automatically.
- After: Add a column that references the other table's primary key: CREATE TABLE orders (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE); Now the database rejects an order with a made-up user_id. ON DELETE decides what happens to the orders if the user is deleted.

**How do you change an existing table's structure?**

- Before: With ALTER TABLE. Add a column: ALTER TABLE users ADD COLUMN bio text; Remove one: ALTER TABLE users DROP COLUMN bio; Rename: ALTER TABLE users RENAME COLUMN name TO full_name; Change a type: ALTER TABLE users ALTER COLUMN age TYPE integer; Add a constraint: ALTER TABLE users ADD CONSTRAINT age_positive CHECK (age > 0); Adding a NOT NULL column to a table that already has rows needs a DEFAULT, or it fails. To remove a whole table, use DROP TABLE IF EXISTS users;
- After: With ALTER TABLE. Add a column: ALTER TABLE users ADD COLUMN bio text; Remove one: ALTER TABLE users DROP COLUMN bio; Rename one: ALTER TABLE users RENAME COLUMN name TO full_name; Add a constraint: ALTER TABLE users ADD CONSTRAINT age_positive CHECK (age > 0); To remove a whole table, use DROP TABLE.

**How do you create an index?**

- Before: CREATE INDEX users_email_idx ON users (email); creates an index on one column, and the name is optional. For a multi-column index, list the columns in order: CREATE INDEX ON orders (user_id, created_at); CREATE UNIQUE INDEX also enforces uniqueness. Remove one with DROP INDEX users_email_idx; Add indexes for columns you often filter, join or sort by, not for every column, because each one slows down writes. Check with EXPLAIN that queries actually use it.
- After: CREATE INDEX users_email_idx ON users (email); creates an index on a column. Remove it with DROP INDEX users_email_idx; Index columns you often filter, join or sort by, not every column, because each index slows down writes.

## Joins, Pagination and SQL in a Backend (02-joins-pagination-and-sql-in-a-backend.md)

**How do CRUD operations map to HTTP methods, SQL and MongoDB?**

- Before: Create is POST in HTTP, INSERT in SQL and insertOne in MongoDB. Read is GET, SELECT and find. Update is PATCH for a partial change or PUT for a full replacement, UPDATE in SQL and updateOne in MongoDB. Delete is DELETE, DELETE and deleteOne. A common mistake is mixing up the verbs: POST creates and GET reads. Always include a WHERE clause on UPDATE and DELETE, or you change every row.
- After: Create is POST in HTTP, INSERT in SQL and insertOne in MongoDB. Read is GET, SELECT and find. Update is PATCH (partial change) or PUT (full replacement), UPDATE in SQL and updateOne in MongoDB. Delete is DELETE, DELETE and deleteOne. Always include a WHERE clause on UPDATE and DELETE, or you change every row.

**What's the difference between INNER, LEFT, RIGHT and FULL JOIN?**

- Before: An INNER JOIN returns only rows that match on both sides, like users who have placed orders. A LEFT JOIN returns every row from the left table plus any matches from the right, with NULLs where there's no match, so users with no orders still appear. A RIGHT JOIN is the mirror image and keeps every row from the right table; most people just swap the tables and write a LEFT JOIN. A FULL OUTER JOIN keeps all rows from both tables, matched where possible. MySQL doesn't support FULL JOIN directly.
- After: INNER JOIN returns only rows that match on both sides, like users who have placed orders. LEFT JOIN keeps every row from the left table, with NULLs where there's no match, so users with no orders still appear. RIGHT JOIN is the mirror image, and FULL JOIN keeps all rows from both tables.

**How would you find all users who have never placed an order?**

- Before: Use a LEFT JOIN and keep the rows where the right side found no match: SELECT u.id, u.name FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL; The LEFT JOIN keeps every user, and users without orders get NULL in the order columns. NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id) does the same job and is often clearer. Avoid NOT IN with a subquery that can return NULL, because then it matches nothing.
- After: Use a LEFT JOIN and keep the rows where the right side found no match: SELECT u.id, u.name FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL; The LEFT JOIN keeps every user, and users without orders get NULL in the order columns. NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id) does the same job.

**What's the difference between WHERE and HAVING?**

- Before: WHERE filters individual rows before grouping, and HAVING filters groups after GROUP BY has aggregated them. For example, SELECT user_id, COUNT(*) FROM orders WHERE status = 'paid' GROUP BY user_id HAVING COUNT(*) > 5 first keeps paid orders, groups them per user, then keeps users with more than five. You can't use an aggregate like COUNT in WHERE. Filter with WHERE where you can, because it shrinks the data before grouping.
- After: WHERE filters individual rows before grouping, and HAVING filters groups after GROUP BY. For example, SELECT user_id, COUNT(*) FROM orders WHERE status = 'paid' GROUP BY user_id HAVING COUNT(*) > 5 keeps paid orders, then users with more than five. You can't use an aggregate like COUNT in WHERE.

**How do you paginate results from a database?**

- Before: The simplest way is LIMIT and OFFSET: page 3 with 10 per page is ORDER BY id LIMIT 10 OFFSET 20. It is easy but gets slow on deep pages, because the database still walks past all the skipped rows, and results can shift if rows are added meanwhile. Keyset (cursor) pagination avoids that by asking for rows after the last one seen: WHERE id > $1 ORDER BY id LIMIT 10. It stays fast with an index, but you can't jump straight to page 50. Always use a stable ORDER BY.
- After: The simplest way is LIMIT and OFFSET: page 3 with 10 per page is ORDER BY id LIMIT 10 OFFSET 20. It gets slow on deep pages. Keyset pagination is faster: ask for rows after the last one seen, WHERE id > $1 ORDER BY id LIMIT 10.

**What is the N+1 query problem, and how do you avoid it?**

- Before: It's when you run one query for a list and then one more query per item to load related data, so 100 posts cause 101 queries. Each round trip to the database adds latency, and it gets worse as the list grows. Fix it by loading the related data in one query with a JOIN, or in two queries with WHERE id IN (...). With an ORM, use its eager loading, such as include in Prisma or Sequelize, or populate in Mongoose. Query logs show it as many near-identical queries.
- After: It's when you run one query for a list, then one more query per item to load related data, so 100 posts cause 101 queries. Each round trip adds latency. Fix it by loading the related data in one query with a JOIN, or with an ORM's eager loading.

**What is a database migration, and why use migrations instead of editing the schema by hand?**

- Before: A migration is a versioned script that changes the schema, such as creating a table or adding a column, and it is kept in version control with the code. Running them in order brings any database, whether a teammate's laptop, CI or production, to the same structure. Hand edits drift between environments and can't be reviewed or rolled back. Tools like node-pg-migrate, Knex, Prisma or Flyway run them and track which have been applied. Changing a live table needs care, since some changes lock it.
- After: A migration is a versioned script that changes the schema, like adding a column, and it's kept in version control. Running them in order brings any database, from a teammate's laptop to production, to the same structure. Hand edits drift between environments and can't be reviewed.

**What is an ORM, and what are its trade-offs compared with writing SQL?**

- Before: An ORM maps tables to objects in your code, like Prisma, Sequelize or TypeORM, so you query with methods instead of SQL strings. It saves boilerplate, gives types, handles migrations and uses parameterized queries by default. The costs are a learning curve, hidden queries such as N+1 loops, and less control over complex queries, where raw SQL is clearer and faster. A reasonable approach is to use the ORM for everyday CRUD and drop to raw SQL, still parameterized, for reports and tricky joins.
- After: An ORM, like Prisma or Sequelize, maps tables to objects so you query with methods instead of SQL strings. It saves boilerplate and uses parameterized queries by default. The costs are hidden queries like N+1 and less control over complex queries, where raw SQL is clearer.

**How should a backend connect to its database, and why use a connection pool?**

- Before: Read the connection string from an environment variable, connect once when the server starts, and reuse that connection for every request. Opening a new connection per request is slow and can exhaust the database's connection limit. A pool keeps a set of open connections and lends them out: in Node, pg has Pool, and Mongoose and the MongoDB driver keep a built-in pool. In pg, use pool.query for single queries, and check out a client only when you need a transaction. If startup connection fails, log and exit.
- After: Read the connection string from an environment variable and connect once when the server starts. A connection pool keeps a set of open connections and lends them out, because opening a new connection per request is slow. In Node, pg has Pool.

**How do you set up databases for development and production?**

- Before: Use a separate database and separate credentials for each environment, so a bug or a bad test never touches real data. Pick the connection string through environment variables: a git-ignored .env file locally, and the host's secret settings in production. Development can use a local database or a free cluster with seed data, and tests should use their own throwaway database. Production gets backups, monitoring, a restricted user and limited network access. Run the same migrations in every environment.
- After: Use a separate database and separate credentials for each environment, so a bug or a bad test never touches real data. Pick the connection string through environment variables: a git-ignored .env file locally, and the host's secret settings in production. Tests should use their own throwaway database. Run the same migrations in every environment.

**Why should database credentials live in environment variables, not in code?**

- Before: Code is copied around, committed to version control and often shared, so a password in it will leak and stay in the git history even after you delete it. Environment variables, loaded from a git-ignored .env file locally or from a secrets manager in production, keep secrets out of the repository and let each environment use different credentials. Also use least-privilege database users, and rotate any secret that has been exposed.
- After: Code is committed to version control and shared, so a password in it will leak and stay in the git history. Environment variables, loaded from a git-ignored .env file locally or from the host's secret settings in production, keep secrets out of the repository and let each environment use different credentials.

## PostgreSQL Basics, Data Types and Constraints (03-postgresql-basics-data-types-and-constraints.md)

**What is PostgreSQL, and why is it a common choice for a Node.js backend?**

- Before: PostgreSQL is an open-source relational database known for being reliable, standards-compliant and fully ACID. It's a common pick for Node backends because it's free, runs everywhere, and every major host offers it as a managed service (Neon, Supabase, AWS RDS, Render). It also goes beyond basic SQL: JSONB columns for flexible data, arrays, full-text search, and extensions like PostGIS for maps and pgvector for AI embeddings. From Node you talk to it with the pg library (node-postgres) or an ORM like Prisma or Drizzle.
- After: PostgreSQL is an open-source relational database known for being reliable and fully ACID. It's free, every major host offers it as a managed service, and it supports extras like JSONB columns. From Node you use the pg library or an ORM like Prisma.

**Why might a team choose PostgreSQL over MySQL?**

- Before: Both are solid relational databases, so either works for a typical web app. Postgres tends to win when you want richer data types (JSONB, arrays, UUID, ranges), stricter standards and data validation, powerful extensions (PostGIS, pg_trgm, pgvector), and transactional schema changes: a failed migration in Postgres rolls back cleanly, while in MySQL each schema change commits on its own. MySQL is simple, very widespread (WordPress and many PHP stacks), and well known for read-heavy workloads. In an interview, name the trade-off rather than claiming one is always better.
- After: Both are solid, so either works for a typical web app. Postgres tends to win on richer data types like JSONB and arrays, and on powerful extensions. MySQL is simple and very widespread. In an interview, name the trade-off rather than claiming one is always better.

**In Postgres, what's the difference between a database, a schema and a table?**

- Before: A Postgres server (cluster) holds several databases, and a connection always points at one of them; you can't join tables across databases. Inside a database, schemas are namespaces that group tables, views and functions. Every database starts with a schema called public, which is where your tables go unless you say otherwise. A table lives in a schema, so its full name is schema.table, like public.users. Most small apps use only public; schemas help separate areas like auth and billing or different tenants.
- After: A Postgres server holds several databases, and a connection points at one of them. Inside a database, schemas are namespaces that group tables, and every database starts with one called public. A table lives in a schema, so its full name is schema.table, like public.users.

**How would you explore an unfamiliar Postgres database?**

- Before: Connect with psql (or a GUI like pgAdmin, DBeaver or TablePlus) using the connection string. In psql, \l lists databases, \c dbname connects to one, \dt lists tables, \d users shows a table's columns, types, indexes and foreign keys, and \q quits. The same information is available in SQL through information_schema.columns, which is handy from code. Then read the migration files, because they show how the schema got to its current state and why.
- After: Connect with psql (or a GUI like pgAdmin or DBeaver) using the connection string. In psql, \l lists databases, \c dbname connects to one, \dt lists tables, \d users shows a table's columns, indexes and foreign keys, and \q quits. Then read the migration files, because they show how the schema got to its current state.

**Which column types would you choose for a typical users or orders table?**

- Before: An identity integer or bigint, or a uuid, for the primary key. text for names and emails, boolean for flags, timestamptz for anything time-related like created_at, and numeric (or integer cents) for money. Use integer for counts and quantities, date only for calendar days with no time like a birthday, and jsonb for genuinely flexible data such as settings. Pick the narrowest type that fits, then add constraints (NOT NULL, CHECK, UNIQUE) so the database rejects bad data even if the API has a bug.
- After: An identity integer or a uuid for the primary key, text for names and emails, boolean for flags, timestamptz for times like created_at, and numeric for money. Then add constraints like NOT NULL and UNIQUE so the database rejects bad data even if the API has a bug.

**What's the difference between text and varchar(n) in Postgres?**

- Before: In Postgres they're stored the same way and perform the same: varchar(n) is just text with a length check. So the choice is about rules, not speed. Use text by default, and varchar(n) or a CHECK (char_length(name) <= 60) when there's a real business limit. A CHECK is easier to change later. Avoid char(n), which pads values with spaces. This is different from some other databases, where varchar sizes affect storage, so don't carry that habit over.
- After: In Postgres they perform the same: varchar(n) is just text with a length check. Use text by default, and varchar(n) or a CHECK (char_length(name) <= 60) when there's a real business limit. Avoid char(n), which pads values with spaces.

**Why should you use timestamptz instead of timestamp?**

- Before: timestamptz (timestamp with time zone) stores an exact moment in time: Postgres converts the input to UTC and converts it back to the session's time zone when you read it. Plain timestamp stores a date and clock time with no zone, so 9:00 means nothing on its own, and you get bugs as soon as servers, users or daylight saving time differ. Use timestamptz for created_at, expires_at and anything that happened at a moment, and format it for the user's time zone in the frontend. In Node, pg returns it as a JavaScript Date.
- After: timestamptz stores an exact moment in time: Postgres converts it to UTC and back to the session's time zone when you read it. Plain timestamp stores a clock time with no zone, so 9:00 means nothing on its own, and you get bugs once servers, users or daylight saving differ. Use timestamptz for created_at and anything that happened at a moment.

**How should you store money in Postgres?**

- Before: Use numeric with a fixed scale, like numeric(12, 2), or store integer cents. Both are exact. Never use real or double precision, because floating-point can't represent values like 0.1 exactly, so totals drift by fractions of a cent. Avoid Postgres's money type too, since its formatting depends on a locale setting. One gotcha in Node: pg returns numeric as a string, so it doesn't lose precision; convert it deliberately, or keep cents as integers and format them in the UI.
- After: Use numeric with a fixed scale, like numeric(12, 2), or store integer cents. Both are exact. Never use real or double precision, because floating-point can't represent values like 0.1 exactly, so totals drift by fractions of a cent. One gotcha in Node: pg returns numeric as a string, so convert it deliberately.

**What's the difference between SERIAL, an identity column and a UUID for a primary key?**

- Before: SERIAL is an older Postgres shorthand that creates an integer column with a sequence behind it. The modern, SQL-standard way is an identity column: id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, which also stops anyone from accidentally inserting their own ids. Both give small, ordered, fast keys, but they're guessable in URLs (/users/42). A uuid (gen_random_uuid(), built in since Postgres 13) is unguessable and can be generated anywhere, at the cost of bigger indexes; time-ordered UUIDv7 (uuidv7() in Postgres 18) indexes better than random ones.
- After: SERIAL is an older Postgres shorthand for an auto-incrementing integer. The modern, standard way is an identity column: id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY. Both give small, fast keys, but they're guessable in URLs (/users/42). A uuid is unguessable and can be generated anywhere, at the cost of bigger indexes.

**What constraints can you put on Postgres columns, and why enforce rules in the database as well as the API?**

- Before: NOT NULL requires a value, UNIQUE forbids duplicates, CHECK enforces a condition like CHECK (price >= 0), DEFAULT fills a value when none is given, PRIMARY KEY is unique and not null, and FOREIGN KEY makes a column point at a real row in another table. API validation gives users friendly errors, but it can be bypassed by a bug, a script or a race between two requests. Constraints are the last line of defense: the data stays valid no matter which code writes it.
- After: NOT NULL requires a value, UNIQUE forbids duplicates, CHECK enforces a condition like CHECK (price >= 0), DEFAULT fills a value, PRIMARY KEY is unique and not null, and FOREIGN KEY points at a real row in another table. API validation can be bypassed by a bug or a script, so constraints keep the data valid no matter what writes it.

**What do ON DELETE CASCADE, SET NULL and RESTRICT do on a foreign key?**

- Before: They decide what happens to child rows when the parent row is deleted. CASCADE deletes the children too: deleting a set deletes its cards. SET NULL keeps the children but clears the reference, which suits optional links like an order whose salesperson left. RESTRICT (or the default, NO ACTION) refuses the delete while children exist, which protects records like invoices. Choose per relationship based on whether the child makes sense without its parent, and remember CASCADE can delete far more than you expect.
- After: They decide what happens to child rows when the parent is deleted. CASCADE deletes the children too, like deleting a set deletes its cards. SET NULL keeps them but clears the reference. RESTRICT refuses the delete while children exist.

**What's the difference between JSON and JSONB, and when would you use a JSONB column?**

- Before: json stores the text exactly as given, while jsonb stores a parsed binary form: it drops whitespace and duplicate keys, is a little slower to write, but much faster to query and can be indexed with GIN. Use jsonb by default. A JSONB column fits data whose shape varies or that you always read as a whole, like user preferences, webhook payloads or form answers. Don't use it to avoid designing tables: fields you filter, join or enforce rules on belong in regular columns with constraints.
- After: json stores the text exactly as given, while jsonb stores a parsed binary form that is much faster to query and can be indexed. Use jsonb by default. It fits data whose shape varies, like user preferences or webhook payloads. Don't use it to avoid designing tables: fields you filter, join or enforce rules on belong in regular columns.

**How would you restrict a Postgres column to a fixed set of values?**

- Before: Three common options. A CHECK constraint, like CHECK (status IN ('draft', 'published')), is simple and easy to change in a migration. An ENUM type (CREATE TYPE status AS ENUM (...)) is compact and self-documenting, but removing a value later is awkward. A lookup table with a foreign key is the most flexible, and right when the values need extra data like a label or sort order, or when admins should be able to add values. For a short list that rarely changes, a CHECK is usually the pragmatic choice.
- After: The simplest way is a CHECK constraint, like CHECK (status IN ('draft', 'published')). An ENUM type also works, but removing a value later is awkward. A lookup table with a foreign key is the most flexible when values need extra data.

**Why does Postgres say column "userid" does not exist when you created a column called userId?**

- Before: Postgres folds unquoted identifiers to lowercase, so userId becomes userid. If the column was created with quotes ("userId"), it keeps its capital letter, and from then on you must quote it every time. Mixing the two is a classic source of "does not exist" errors. The convention is to name tables and columns in lowercase snake_case (user_id, created_at) and never quote them, then map them to camelCase in JavaScript, for example with aliases or a small mapping function.
- After: Postgres folds unquoted names to lowercase, so userId becomes userid. If the column was created with quotes ("userId"), it keeps its capital and you must quote it every time. The convention is lowercase snake_case (user_id, created_at), never quoted, then map to camelCase in JavaScript.

**How do you make emails unique regardless of letter case?**

- Before: A plain UNIQUE constraint treats Ana@x.com and ana@x.com as different values, so the same person could sign up twice. Create a unique index on the lowercased value, CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email)), and query with WHERE lower(email) = lower($1) so the index is used. Another option is the citext extension, a case-insensitive text type. Either way, also trim and lowercase emails in the API before saving, so stored data is consistent.
- After: A plain UNIQUE constraint treats Ana@x.com and ana@x.com as different values. Create a unique index on the lowercased value: CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email)), and query with WHERE lower(email) = lower($1). Another option is the citext type, which is case-insensitive text.

**What's the difference between DELETE, TRUNCATE and DROP?**

- Before: DELETE removes the rows that match a WHERE clause, one by one, firing triggers and foreign key actions; without WHERE it empties the table. TRUNCATE removes every row at once, which is much faster on big tables; add RESTART IDENTITY to reset the id counter and CASCADE to also empty tables that reference it. DROP TABLE removes the table itself, structure and all. In Postgres, TRUNCATE can still be rolled back inside a transaction. TRUNCATE is common for resetting a test database between runs.
- After: DELETE removes the rows that match a WHERE clause; without WHERE it empties the table. TRUNCATE removes every row at once, which is much faster on big tables, and is common for resetting a test database. DROP TABLE removes the table itself, structure and all.

**How would you implement a soft delete in PostgreSQL?**

- Before: Add a nullable deleted_at timestamptz column, and "delete" with UPDATE ... SET deleted_at = now() instead of DELETE. Every normal query then filters WHERE deleted_at IS NULL, which is easy to forget, so some teams put that filter in a view. Uniqueness needs care: a plain UNIQUE on email would block someone re-registering after deletion, so use a partial unique index, CREATE UNIQUE INDEX ON users (email) WHERE deleted_at IS NULL. Keep hard deletes for cases like privacy requests, where the data must really go.
- After: Add a nullable deleted_at column, and "delete" with UPDATE ... SET deleted_at = now() instead of DELETE. Every normal query then filters WHERE deleted_at IS NULL, which is easy to forget.

**How do you keep created_at and updated_at correct in Postgres?**

- Before: created_at is easy: created_at timestamptz NOT NULL DEFAULT now(). updated_at is harder, because Postgres has no automatic "on update" column option like MySQL. Either set it in every UPDATE (SET name = $1, updated_at = now()), or add a trigger: a small function that sets NEW.updated_at = now(), attached BEFORE UPDATE on the table, so it can't be forgotten. Note that now() returns the start time of the current transaction, so every row changed in one transaction gets the same timestamp.
- After: created_at is easy: created_at timestamptz NOT NULL DEFAULT now(). Postgres has no automatic on-update column, so for updated_at either set it in every UPDATE (SET name = $1, updated_at = now()), or add a trigger that sets it before each update so it can't be forgotten.

## Using PostgreSQL from Node.js (04-using-postgresql-from-nodejs.md)

**How do you run a query against PostgreSQL from Node.js with the pg library?**

- Before: Create one Pool when the app starts, from an environment variable: const pool = new Pool({ connectionString: process.env.DATABASE_URL }). Then run const { rows } = await pool.query('SELECT id, name FROM users WHERE id = $1', [id]). The result has rows, an array of plain objects keyed by column name, and rowCount, the number of rows returned or changed. Values always go in the array, matched to $1, $2 and so on, never into the SQL string. If rows is empty, the API usually returns 404.
- After: Create one Pool at startup: const pool = new Pool({ connectionString: process.env.DATABASE_URL }). Then run const { rows } = await pool.query('SELECT id, name FROM users WHERE id = $1', [id]). Values go in the array, never into the SQL string.

**How do you run a transaction with node-postgres?**

- Before: Check out one client from the pool, because every statement in a transaction must use the same connection: const client = await pool.connect(). Then try { await client.query('BEGIN'); run your queries on client; await client.query('COMMIT') } catch (err) { await client.query('ROLLBACK'); throw err } finally { client.release() }. Calling pool.query('BEGIN') doesn't work, since each pool.query may run on a different connection. Always release in finally, or the pool runs out of clients and the app hangs. Many teams wrap this in a withTransaction(callback) helper.
- After: Check out one client from the pool, because a transaction must stay on one connection: const client = await pool.connect(). Then try { await client.query('BEGIN'); ...queries on client...; await client.query('COMMIT') } catch (err) { await client.query('ROLLBACK'); throw err } finally { client.release() }. Always release the client, or the pool runs out.

**What does RETURNING do, and why is it useful in an API?**

- Before: RETURNING makes INSERT, UPDATE or DELETE send back the affected rows, so you don't need a second SELECT. INSERT INTO cards (question, answer) VALUES ($1, $2) RETURNING id, question, answer, created_at gives you the new row with its generated id and defaults, ready to send back with a 201. For UPDATE ... WHERE id = $1 RETURNING *, an empty result means no row matched, so you return 404. It saves a round trip and avoids a race where another request changes the row between your write and your read.
- After: RETURNING makes INSERT, UPDATE or DELETE send back the affected rows, so you don't need a second SELECT. INSERT INTO cards (question, answer) VALUES ($1, $2) RETURNING * gives you the new row with its generated id. For an UPDATE, an empty result means no row matched, so return 404.

**What is an upsert, and how do you write one in Postgres?**

- Before: An upsert inserts a row, or updates it if it already exists, in one atomic statement. In Postgres: INSERT INTO progress (user_id, card_id, box) VALUES ($1, $2, $3) ON CONFLICT (user_id, card_id) DO UPDATE SET box = EXCLUDED.box, where EXCLUDED is the row you tried to insert. ON CONFLICT DO NOTHING skips duplicates instead. The conflict columns must have a unique constraint or index. Gotcha: with DO NOTHING, RETURNING gives no row for a skipped duplicate. Upserts avoid the race in "SELECT, then INSERT or UPDATE".
- After: An upsert inserts a row, or updates it if it already exists, in one statement: INSERT INTO progress (user_id, card_id, box) VALUES ($1, $2, $3) ON CONFLICT (user_id, card_id) DO UPDATE SET box = EXCLUDED.box. EXCLUDED is the row you tried to insert. ON CONFLICT DO NOTHING skips duplicates instead.

**How should your API respond when an INSERT violates a unique constraint?**

- Before: Let the database enforce it and translate the error. node-postgres errors carry the Postgres error code: '23505' is a unique violation, '23503' a foreign key violation, '23502' a NOT NULL violation and '23514' a CHECK violation. So catch the error, and if err.code === '23505' return 409 Conflict with a message like "That email is already registered"; err.constraint tells you which constraint failed. Checking with a SELECT first isn't enough, because two requests can both pass the check before either inserts. Never send the raw database error to the client.
- After: Let the database enforce it, then catch the error. In node-postgres, err.code === '23505' means a unique violation, so return 409 Conflict with a message like "That email is already registered". Never send the raw database error to the client.

**What can't you pass as a $1 parameter, and how do you handle a dynamic ORDER BY safely?**

- Before: Parameters can only stand in for values. Table names, column names, sort direction and keywords can't be parameters, so ORDER BY $1 doesn't sort by that column. Concatenating user input there opens SQL injection again. Use an allowlist instead: const sortColumns = { name: 'name', newest: 'created_at' }, then build the SQL from sortColumns[req.query.sort] ?? 'created_at' and allow only 'ASC' or 'DESC'. Unknown values fall back to the default. If you must insert identifiers dynamically, use a library that escapes them, like pg-format's %I.
- After: Parameters only stand in for values, not column names or sort direction, so ORDER BY $1 doesn't work. Use an allowlist instead: const sortColumns = { name: 'name', newest: 'created_at' }, and build the SQL from sortColumns[req.query.sort] ?? 'created_at'. Never concatenate user input.

**What type surprises can you hit when reading Postgres results in Node?**

- Before: pg converts most types for you, with a few catches. bigint (int8) and numeric come back as strings, because JavaScript numbers can't hold every value exactly; COUNT(*) returns bigint, so a count arrives as '42'. Cast in SQL (COUNT(*)::int) or convert with Number() when values are small. timestamptz becomes a JavaScript Date, and a date column also becomes a Date at local midnight, which can shift a day across time zones. json and jsonb arrive already parsed, Postgres arrays become JS arrays, and NULL becomes null.
- After: The main catch is that bigint and numeric come back as strings, because JavaScript numbers can't hold every value exactly. COUNT(*) returns bigint, so a count arrives as '42'. Cast in SQL (COUNT(*)::int) or convert with Number(). Also, timestamptz becomes a JavaScript Date, and json and jsonb arrive already parsed.

**How do you map snake_case columns to camelCase in JavaScript?**

- Before: Postgres convention is snake_case (created_at), while JavaScript uses camelCase (createdAt). The simplest fix is aliasing in SQL: SELECT created_at AS "createdAt"; the quotes keep the capital letter. Another option is a small mapping function applied to every row, so the SQL stays plain. ORMs and query builders like Prisma, Drizzle and Knex can do this mapping automatically. Pick one approach and apply it consistently in your data layer, so routes and the frontend only ever see camelCase.
- After: The simplest fix is aliasing in SQL: SELECT created_at AS "createdAt"; the quotes keep the capital letter. Another option is a small function that maps every row, or an ORM that does it for you. Pick one and use it consistently.

**How do you query with a list of ids using node-postgres?**

- Before: Pass a JavaScript array as one parameter and use ANY: SELECT * FROM cards WHERE id = ANY($1::int[]), with [ids]. pg converts the array to a Postgres array. This is simpler and safer than building IN ($1, $2, $3) with one placeholder per id, and the query text stays the same whatever the list length. It's also how you avoid N+1 queries: fetch all related rows for a page of results in one query, then group them in JavaScript. An empty array just matches nothing.
- After: Pass a JavaScript array as one parameter and use ANY: SELECT * FROM cards WHERE id = ANY($1::int[]), with [ids]. This is simpler and safer than building IN ($1, $2, $3) with one placeholder per id, and the query text stays the same whatever the list length. It's also how you avoid N+1 queries: fetch all related rows in one query.

**How would you insert many rows efficiently?**

- Before: Avoid looping over single INSERTs, which costs one round trip per row. Send one statement instead: either a multi-row VALUES list with generated placeholders, VALUES ($1, $2), ($3, $4), or arrays with unnest: INSERT INTO cards (question, answer) SELECT * FROM unnest($1::text[], $2::text[]), passing one array per column. Wrap the work in a transaction so a failure leaves nothing half-inserted. For very large imports, Postgres's COPY command is the fastest option, through the pg-copy-streams package.
- After: Avoid looping over single INSERTs, which costs one round trip per row. Send one statement instead: a multi-row VALUES list, VALUES ($1, $2), ($3, $4), or arrays with unnest: INSERT INTO cards (question, answer) SELECT * FROM unnest($1::text[], $2::text[]), one array per column. Wrap it in a transaction so a failure leaves nothing half-inserted.

**How should you structure database code in an Express app?**

- Before: Put the pool in one module, like db.js exporting pool and a query helper, so the whole app shares one pool. Then keep SQL in a data-access layer, with functions per resource such as getSetBySlug(slug) or createCard(setId, data), instead of writing SQL inside route handlers. Routes handle HTTP (validation, status codes) and call those functions. That keeps SQL in one place, makes it easy to reuse queries and change the schema, and lets tests swap in a fake data layer or run against a test database.
- After: Put the pool in one module, like db.js, so the whole app shares it. Keep SQL in a data-access layer with functions like getSetBySlug(slug), instead of writing SQL inside route handlers. Routes handle HTTP and call those functions.

**What's in a Postgres connection string, and why do hosted databases need SSL?**

- Before: A connection string looks like postgresql://user:password@host:5432/dbname?sslmode=require: the user and password, the host and port (5432 is the default), the database name, and options. Keep it in an environment variable like DATABASE_URL, never in code. Hosted databases (Neon, Supabase, RDS, Render) are reached over the internet, so they require SSL/TLS to encrypt the connection, either with sslmode=require in the URL or the ssl option in pg. A local development database usually runs without SSL.
- After: A connection string looks like postgresql://user:password@host:5432/dbname?sslmode=require: user and password, host and port (5432 is the default), the database name, and options. Keep it in an environment variable like DATABASE_URL, never in code. Hosted databases are reached over the internet, so they require SSL/TLS to encrypt the connection.

**Why might you get "too many connections" errors from a hosted Postgres, and how do you fix it?**

- Before: Every connection uses server memory, so Postgres caps them, and small hosted plans have low limits. Each app instance has its own pool (pg defaults to 10 connections), so several instances, restarts during development or serverless functions that each open a pool add up quickly. Leaked clients that are never released make it worse. Fixes: create one pool per process, set its max size, always release clients, and use a connection pooler such as PgBouncer, or your provider's pooled connection string (Neon and Supabase offer one).
- After: Postgres caps connections, and small hosted plans have low limits. Each app instance has its own pool, so many instances or serverless functions add up fast, and clients that are never released make it worse. Fix it with one pool per process, always releasing clients, and a pooled connection string.

**How do you handle pool errors and close the pool when the server shuts down?**

- Before: Add pool.on('error', handler) to log errors from idle clients, like the database restarting; without a listener, that error can crash the Node process. On shutdown (SIGINT or SIGTERM), stop accepting requests, let in-flight requests finish, then await pool.end(), which closes every connection cleanly. Skipping this leaves connections open on the database side and can make restarts or test runs hang. In tests, call pool.end() in an afterAll hook so the test runner can exit.
- After: Add pool.on('error', handler) to log errors from idle clients, like the database restarting; without a listener, that error can crash the Node process. On shutdown, stop accepting requests, let in-flight ones finish, then await pool.end() to close every connection cleanly. In tests, call pool.end() in an afterAll hook so the test runner can exit.

**How do you avoid a race condition when two requests update the same row at once?**

- Before: Make the update atomic in the database instead of reading, changing in JavaScript, then writing back. For example: UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0 RETURNING stock. If no row comes back, it was sold out. When you need to read, decide and then write, use a transaction with SELECT ... FOR UPDATE, which locks the row until you commit, so the other request waits. Unique constraints and upserts handle the "create if missing" case. Checking in JavaScript alone can't prevent races.
- After: Make the update atomic in the database instead of reading, changing in JavaScript, then writing back: UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0 RETURNING stock. If no row comes back, it was sold out. For read-then-write logic, use a transaction with SELECT ... FOR UPDATE.

**How would you set up a Postgres database for API tests?**

- Before: Use a separate test database, chosen by an environment variable, so tests can never touch development or production data; some teams make the setup refuse to run unless the database name ends in _test. Run your migrations against it before the tests, so the schema matches the app. Reset data between tests, for example with TRUNCATE ... RESTART IDENTITY CASCADE, or run each test inside a transaction and roll it back. Seed only what each test needs, and close the pool when the run finishes.
- After: Use a separate test database, chosen by an environment variable, so tests never touch real data. Run your migrations on it first, and reset data between tests, for example with TRUNCATE ... RESTART IDENTITY CASCADE. Close the pool when the run finishes.

## PostgreSQL Querying and Performance (05-postgresql-querying-and-performance.md)

**What does COALESCE do, and when would you use it?**

- Before: COALESCE returns the first argument that isn't NULL, so it's how you give NULLs a default. COALESCE(nickname, name) shows a nickname if there is one, otherwise the name. It's especially common after a LEFT JOIN or an aggregate: SUM(amount) over no rows returns NULL, not 0, so a user with no orders gets COALESCE(SUM(o.amount), 0). The related NULLIF(a, b) does the opposite, returning NULL when a equals b, which helps avoid division by zero: total / NULLIF(count, 0).
- After: COALESCE returns the first argument that isn't NULL, so it's how you give NULLs a default. COALESCE(nickname, name) shows a nickname if there is one, otherwise the name. It's common after a LEFT JOIN or aggregate: SUM(amount) over no rows returns NULL, not 0, so use COALESCE(SUM(o.amount), 0).

**How do you count rows that match different conditions in one query?**

- Before: Use aggregate FILTER clauses: SELECT COUNT(*) AS total, COUNT(*) FILTER (WHERE status = 'published') AS published, COUNT(*) FILTER (WHERE status = 'draft') AS drafts FROM sets. Each count only includes rows that match its condition, so one table scan gives every number at once. That's ideal for a dashboard, instead of running three separate queries. In databases without FILTER, the portable version is SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END).
- After: Use FILTER: SELECT COUNT(*) AS total, COUNT(*) FILTER (WHERE status = 'published') AS published FROM sets. Each count only includes rows matching its condition, so one query gives every number. The portable version is SUM(CASE WHEN ... THEN 1 ELSE 0 END).

**What is a CTE (WITH clause), and when would you use one?**

- Before: A common table expression names a subquery at the top of a query, so you can read a complex query step by step: WITH recent AS (SELECT * FROM orders WHERE created_at > now() - interval '30 days') SELECT user_id, COUNT(*) FROM recent GROUP BY user_id. Use CTEs to break a long query into named steps, to reuse the same subquery twice, or with WITH RECURSIVE to walk tree data like comment threads or categories. Modern Postgres usually optimizes a simple CTE like an inline subquery, so readability doesn't cost speed.
- After: A common table expression names a subquery at the top of a query, so you can read a complex query step by step: WITH recent AS (SELECT * FROM orders WHERE created_at > now() - interval '30 days') SELECT user_id, COUNT(*) FROM recent GROUP BY user_id. Use it to break a long query into named steps or to reuse the same subquery twice.

**What is a window function, and how is it different from GROUP BY?**

- Before: GROUP BY collapses rows into one row per group. A window function computes a value across related rows but keeps every row. For example, SELECT name, score, RANK() OVER (ORDER BY score DESC) FROM players ranks each player without losing any. PARTITION BY restarts the calculation per group: ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) numbers each user's orders from newest. Common ones are ROW_NUMBER, RANK, running totals with SUM() OVER (ORDER BY ...), and LAG to compare a row with the previous one.
- After: GROUP BY collapses rows into one row per group. A window function computes a value across related rows but keeps every row. For example, SELECT name, score, RANK() OVER (ORDER BY score DESC) FROM players ranks each player without losing any.

**How would you get the most recent order for each user in Postgres?**

- Before: Postgres has a shortcut, DISTINCT ON: SELECT DISTINCT ON (user_id) * FROM orders ORDER BY user_id, created_at DESC. It keeps the first row for each user_id, and the ORDER BY decides which row is first, so it must start with the same columns as DISTINCT ON. The portable version uses a window function: number the rows with ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) in a subquery, then keep the rows where the number is 1. This "latest per group" question comes up often.
- After: Use DISTINCT ON: SELECT DISTINCT ON (user_id) * FROM orders ORDER BY user_id, created_at DESC. It keeps the first row for each user_id, and the ORDER BY decides which row that is. The portable version uses ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) and keeps row number 1.

**How do you query data inside a JSONB column?**

- Before: -> returns a JSON value and ->> returns text: settings ->> 'theme' gives 'dark', and settings -> 'notifications' ->> 'email' goes one level deeper. Compare text results or cast them, like (data ->> 'age')::int > 30. The containment operator @> asks whether the JSON includes a fragment: WHERE tags @> '["sql"]'. For speed on large tables, a GIN index on the column supports @> and key-existence queries. If you filter on the same key constantly, that key probably deserves its own column.
- After: -> returns a JSON value and ->> returns text: settings ->> 'theme' gives 'dark', and settings -> 'notifications' ->> 'email' goes one level deeper. Cast when needed, like (data ->> 'age')::int > 30. The @> operator checks whether the JSON contains a fragment: WHERE tags @> '["sql"]'. A GIN index speeds this up on large tables.

**What's the difference between a view and a materialized view?**

- Before: A view is a saved query: CREATE VIEW active_users AS SELECT ... WHERE deleted_at IS NULL. It stores no data, so it always runs fresh against the tables and is mainly for reuse and simplicity. A materialized view stores the query's result like a table, so reading it is fast, but the data is only as fresh as the last REFRESH MATERIALIZED VIEW. Use one for expensive reports or dashboards that can be a few minutes old, refreshed on a schedule. REFRESH ... CONCURRENTLY avoids blocking readers but needs a unique index.
- After: A view is a saved query. It stores no data, so it always runs fresh against the tables. A materialized view stores the result like a table, so reading it is fast, but it's only as fresh as the last REFRESH MATERIALIZED VIEW.

**How do you find out why a Postgres query is slow?**

- Before: Run EXPLAIN ANALYZE before the query. EXPLAIN shows the plan the planner chose with estimated costs; adding ANALYZE actually runs the query and shows real times and row counts. Look for a Seq Scan (reading the whole table) on a big table where you expected an Index Scan, steps where estimated and actual rows differ a lot, and which step takes most of the time. Because ANALYZE really executes, wrap an UPDATE or DELETE in BEGIN ... ROLLBACK. On a tiny table a Seq Scan is normal, since reading everything is cheaper.
- After: Run EXPLAIN ANALYZE before the query. It shows the plan Postgres chose, with real times and row counts. Look for a Seq Scan (reading the whole table) on a big table where you expected an Index Scan. It really runs the query, so wrap an UPDATE or DELETE in BEGIN ... ROLLBACK.

**Which index types does Postgres offer, and when would you use each?**

- Before: B-tree is the default and covers most cases: equality, ranges, sorting and prefix matches like LIKE 'abc%'. GIN indexes values that contain many items, so it's used for JSONB, arrays and full-text search. GiST supports geometric and range data, including PostGIS locations and "do these time ranges overlap". BRIN is tiny and suits huge tables whose values follow the physical order, like append-only logs by timestamp. Hash indexes handle only equality and are rarely needed. Primary keys and UNIQUE constraints get a B-tree automatically; foreign keys don't.
- After: B-tree is the default and covers most cases: equality, ranges and sorting. GIN is for values with many items, like JSONB, arrays and full-text search. GiST is for geometric and range data, and BRIN is a tiny index for huge tables ordered by something like a timestamp. Hash handles only equality and is rarely needed.

**What are partial and expression indexes in Postgres?**

- Before: A partial index covers only rows matching a WHERE clause: CREATE INDEX ON orders (created_at) WHERE status = 'pending' stays small and fast when you mostly query pending orders, and a partial unique index can enforce uniqueness only among active rows. An expression index indexes a computed value: CREATE INDEX ON users (lower(email)) speeds up WHERE lower(email) = $1. The catch for both: the query has to match. The query's WHERE must imply the partial condition, and it must use the exact same expression, or the planner ignores the index.
- After: A partial index covers only rows matching a WHERE clause: CREATE INDEX ON orders (created_at) WHERE status = 'pending' stays small. An expression index indexes a computed value: CREATE INDEX ON users (lower(email)). The query has to match the condition or expression, or the index is ignored.

**Why is WHERE name ILIKE '%term%' slow, and what are the alternatives?**

- Before: ILIKE is a case-insensitive LIKE. With a wildcard at the start, a normal B-tree index can't help, because the index is sorted from the first character, so Postgres scans every row. For substring search, add the pg_trgm extension and a GIN trigram index, which supports ILIKE '%term%' and fuzzy matching. For searching words in articles or descriptions, use full-text search: to_tsvector('english', body) @@ websearch_to_tsquery('english', $1), with a GIN index. It handles word forms like "run" and "running" and can rank results.
- After: With a wildcard at the start, a normal index can't help, because it's sorted from the first character, so Postgres scans every row. For substring search, use the pg_trgm extension with a GIN index. For searching words in longer text, use full-text search.

**How do you add an index to a large production table without blocking writes?**

- Before: A plain CREATE INDEX blocks inserts, updates and deletes on the table until it finishes, which can mean minutes of failed requests on a big table. CREATE INDEX CONCURRENTLY builds the index while writes continue. It takes longer, can't run inside a transaction block (so some migration tools need a special flag), and if it fails it leaves an invalid index that you drop and retry. On small tables, or before launch, a normal CREATE INDEX is fine. Test big migrations on a copy of production data first.
- After: A plain CREATE INDEX blocks inserts, updates and deletes on the table until it finishes, which can mean minutes of failed requests on a big table. CREATE INDEX CONCURRENTLY builds the index while writes continue. It takes longer and can't run inside a transaction. On small tables, a normal CREATE INDEX is fine.

**How does Postgres let reads and writes happen at the same time?**

- Before: Through MVCC (multi-version concurrency control). An UPDATE doesn't overwrite a row in place: it writes a new version and marks the old one as expired. Each transaction reads from a consistent snapshot, so readers never block writers and writers never block readers; only two writes to the same row wait for each other. The default isolation level is Read Committed, where each statement sees data committed before it began. Old row versions pile up as dead rows, and VACUUM (run automatically by autovacuum) cleans them up.
- After: Through MVCC (multi-version concurrency control). An UPDATE doesn't overwrite a row in place: it writes a new version and marks the old one as expired. Each transaction reads from a consistent snapshot, so readers don't block writers and writers don't block readers. Old row versions are cleaned up later by VACUUM, which runs automatically.

**How would you back up and restore a Postgres database?**

- Before: For a logical backup, pg_dump exports a database as SQL or in its compressed custom format (pg_dump -Fc), and pg_restore or psql loads it back, which is also how you copy data between environments. Managed providers (Neon, Supabase, RDS) take automatic backups and offer point-in-time recovery, which restores the database to a moment just before a bad migration or accidental delete. Whatever you use, test restoring regularly, because a backup you've never restored isn't a reliable backup, and keep backups as protected as the database.
- After: pg_dump exports a database to a file, and pg_restore or psql loads it back. Managed providers like Neon and RDS take automatic backups and offer point-in-time recovery. Test restoring regularly, because a backup you've never restored isn't reliable.

