# Set: SQL Syntax Basics
Description: How to write everyday SQL: reading, filtering, sorting, grouping, inserting, updating, deleting, creating and changing tables, joins, subqueries, CASE and common functions.

Q: What are the main categories of SQL statements?
A: DDL (data definition) defines structure: CREATE, ALTER, DROP. DML (data manipulation) changes data: INSERT, UPDATE, DELETE. SELECT reads data, and some people call that DQL. DCL (data control) handles permissions with GRANT and REVOKE. Transaction control is BEGIN, COMMIT and ROLLBACK.

Q: How do you retrieve data from a table?
A: Use SELECT with the columns you want and FROM with the table: SELECT name, email FROM users; SELECT * returns every column, which is fine for exploring but wasteful in app code. You can rename output with an alias, like SELECT price * quantity AS line_total. Without ORDER BY, rows come back in no guaranteed order.

Q: How would you write a SQL query that selects, filters, sorts and limits rows?
A: SELECT name, email FROM users WHERE age > 18 ORDER BY name ASC LIMIT 10; Name the columns you need instead of SELECT *. Without ORDER BY, LIMIT returns an arbitrary set of rows.

Q: How do you filter rows with conditions?
A: Use WHERE with comparison operators: =, <> (not equal), <, >, <=, >=. Combine conditions with AND, OR and NOT: SELECT * FROM products WHERE price < 20 AND (category = 'books' OR category = 'games'); Use parentheses when you mix AND and OR, because AND binds tighter. Text goes in single quotes.

Q: How do you filter by a list of values or a range?
A: IN matches any value in a list: WHERE status IN ('pending', 'shipped'), which is shorter than several ORs. BETWEEN matches a range and includes both ends: WHERE price BETWEEN 10 AND 20. NOT IN excludes a list, but if the list contains a NULL it matches nothing.

Q: How do you search for text that matches a pattern?
A: Use LIKE with wildcards: % matches any number of characters and _ matches exactly one. WHERE name LIKE 'An%' finds names starting with An, and LIKE '%an%' finds names containing an. LIKE is case-sensitive in Postgres; ILIKE ignores case. A pattern starting with % can't use a normal index, so it's slow on big tables.

Q: Why does column = NULL never match anything in SQL, and what should you use instead?
A: NULL means unknown, and comparing anything to an unknown gives unknown, not true, so the row is never returned. That's true even for NULL = NULL. Use IS NULL or IS NOT NULL instead. Also, a row with a NULL won't match comparisons like column <> 5 either.

Q: How do you sort results by more than one column?
A: List the columns in ORDER BY, each with its own direction: ORDER BY last_name ASC, first_name ASC sorts by last name, then breaks ties by first name. ORDER BY created_at DESC puts the newest first. ASC is the default. For pagination, add a unique column like id last, so equal rows always come back in the same order.

Q: How do you remove duplicate values from query results?
A: SELECT DISTINCT city FROM users returns each city once. With several columns, DISTINCT applies to the combination. To count unique values, use COUNT(DISTINCT city). DISTINCT only changes the output, not the table. If you add it just to hide duplicates from a join, check the join first, because it's probably matching too many rows.

Q: In what order are a query's clauses written, and in what order does the database run them?
A: You write SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. The database runs FROM and JOIN first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT. That's why you can't use a SELECT alias in WHERE, because WHERE runs before SELECT, but you can in ORDER BY. It's also why aggregates go in HAVING, not WHERE.

Q: What are aggregate functions and GROUP BY used for?
A: Aggregate functions (COUNT, SUM, AVG, MIN, MAX) compute one value from many rows. GROUP BY gives one result per group: SELECT customer_id, COUNT(*) AS orders FROM orders GROUP BY customer_id. WHERE filters rows before grouping and HAVING filters the groups afterward.

Q: What's the difference between COUNT(*), COUNT(column) and COUNT(DISTINCT column)?
A: COUNT(*) counts rows, whatever they contain. COUNT(phone) counts only rows where phone isn't NULL. COUNT(DISTINCT phone) counts the different non-NULL values. For example, COUNT(*) on an orders table is the number of orders, and COUNT(DISTINCT user_id) is the number of customers who ordered.

Q: How would you find duplicate rows in a table using SQL?
A: Group by the columns that define a duplicate and keep only groups with more than one row: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1. HAVING is needed because the count only exists after grouping. To prevent duplicates in future, add a unique constraint.

Q: How do you write a join between tables?
A: Name the second table after JOIN and say how rows match with ON: SELECT o.id, o.total, u.name FROM orders o JOIN users u ON u.id = o.user_id; The short names o and u are table aliases. JOIN on its own means INNER JOIN. For a third table, add another JOIN. You usually join a foreign key to a primary key.

Q: How do you use a subquery?
A: A subquery is a SELECT inside another query, in parentheses. For example, SELECT * FROM users WHERE id IN (SELECT user_id FROM orders WHERE total > 100) finds users with a big order. Many subqueries can also be written as joins.

Q: How do you combine the results of two queries into one list?
A: Use UNION: SELECT email FROM customers UNION SELECT email FROM newsletter_subscribers returns one combined list with duplicates removed. UNION ALL keeps duplicates and is faster. Both queries must return the same number of columns with compatible types.

Q: How do you write if/else logic in a SQL query?
A: Use a CASE expression: SELECT name, CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END AS grade FROM students; The first true condition wins, and without ELSE unmatched rows get NULL.

Q: Which string functions do you use most in SQL?
A: Joining text: first_name || ' ' || last_name, or concat(first_name, ' ', last_name). Case: lower(email) and upper(code). Length: length(name). Cleaning: trim(name) removes surrounding spaces. Replacing: replace(slug, '-', ' '). A common use is a case-insensitive comparison like lower(email) = lower($1).

Q: How do you work with dates and times in SQL?
A: now() gives the current timestamp. You can add or subtract intervals: WHERE created_at > now() - interval '7 days' finds the last week. date_trunc('month', created_at) rounds down to the start of the month, which is how you group by month. EXTRACT(year FROM created_at) pulls out one part. Store moments as timestamptz.

Q: How do you convert a value from one type to another?
A: Use CAST(value AS type), like CAST('42' AS integer), or Postgres's shorter :: syntax: '42'::integer. It fails with an error if the value can't convert, such as 'abc'::integer. A common use is COUNT(*)::int, so Node receives a number instead of a string.

Q: How do you add data to a table?
A: Use INSERT INTO with the columns and matching values: INSERT INTO users (email, name) VALUES ('ana@example.com', 'Ana'); Columns you leave out get their DEFAULT. In Postgres, add RETURNING id to get the new id back.

Q: How do you copy the results of a query into a table?
A: Use INSERT with a SELECT instead of VALUES: INSERT INTO archived_orders (id, user_id, total) SELECT id, user_id, total FROM orders WHERE created_at < '2025-01-01'; The selected columns must line up with the column list. It's handy for archiving.

Q: How do you change existing data?
A: Use UPDATE with SET and a WHERE clause: UPDATE users SET name = 'Ana Lopez', updated_at = now() WHERE id = 7; Without WHERE, every row is updated, which is the classic disaster. Test the WHERE with a SELECT first.

Q: How do you delete data from a table?
A: DELETE FROM users WHERE id = 7; removes the matching rows. Forgetting WHERE deletes every row, so check with a SELECT first. TRUNCATE empties a table quickly, and DROP TABLE removes the table itself.

Q: How do you create a new database?
A: CREATE DATABASE handbook; creates an empty database, and DROP DATABASE handbook; deletes it with everything inside, so be careful. In psql, switch to it with \c handbook, or point your app's connection string at it. Each environment (development, test, production) normally gets its own database.

Q: How do you create a table?
A: Use CREATE TABLE with each column's name, type and constraints: CREATE TABLE users (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text NOT NULL UNIQUE, created_at timestamptz NOT NULL DEFAULT now()); The primary key identifies each row, NOT NULL makes a column required and UNIQUE forbids duplicates.

Q: How do you link two tables with a foreign key?
A: Add a column that references the other table's primary key: CREATE TABLE orders (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE); Now the database rejects an order with a made-up user_id. ON DELETE decides what happens to the orders if the user is deleted.

Q: How do you change an existing table's structure?
A: With ALTER TABLE. Add a column: ALTER TABLE users ADD COLUMN bio text; Remove one: ALTER TABLE users DROP COLUMN bio; Rename one: ALTER TABLE users RENAME COLUMN name TO full_name; Add a constraint: ALTER TABLE users ADD CONSTRAINT age_positive CHECK (age > 0); To remove a whole table, use DROP TABLE.

Q: How do you create an index?
A: CREATE INDEX users_email_idx ON users (email); creates an index on a column. Remove it with DROP INDEX users_email_idx; Index columns you often filter, join or sort by, not every column, because each index slows down writes.
