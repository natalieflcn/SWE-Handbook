# Set: Joins, Pagination and SQL in a Backend
Description: CRUD in SQL, the four join types, WHERE vs HAVING, pagination, N+1 queries, migrations, ORMs, connection pooling and database environments.

Q: How do CRUD operations map to HTTP methods, SQL and MongoDB?
A: Create is POST in HTTP, INSERT in SQL and insertOne in MongoDB. Read is GET, SELECT and find. Update is PATCH (partial change) or PUT (full replacement), UPDATE in SQL and updateOne in MongoDB. Delete is DELETE, DELETE and deleteOne. Always include a WHERE clause on UPDATE and DELETE, or you change every row.

Q: What's the difference between INNER, LEFT, RIGHT and FULL JOIN?
A: INNER JOIN returns only rows that match on both sides, like users who have placed orders. LEFT JOIN keeps every row from the left table, with NULLs where there's no match, so users with no orders still appear. RIGHT JOIN is the mirror image, and FULL JOIN keeps all rows from both tables.

Q: How would you find all users who have never placed an order?
A: Use a LEFT JOIN and keep the rows where the right side found no match: SELECT u.id, u.name FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL; The LEFT JOIN keeps every user, and users without orders get NULL in the order columns. NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id) does the same job.

Q: What's the difference between WHERE and HAVING?
A: WHERE filters individual rows before grouping, and HAVING filters groups after GROUP BY. For example, SELECT user_id, COUNT(*) FROM orders WHERE status = 'paid' GROUP BY user_id HAVING COUNT(*) > 5 keeps paid orders, then users with more than five. You can't use an aggregate like COUNT in WHERE.

Q: How do you paginate results from a database?
A: The simplest way is LIMIT and OFFSET: page 3 with 10 per page is ORDER BY id LIMIT 10 OFFSET 20. It gets slow on deep pages. Keyset pagination is faster: ask for rows after the last one seen, WHERE id > $1 ORDER BY id LIMIT 10.

Q: What is the N+1 query problem, and how do you avoid it?
A: It's when you run one query for a list, then one more query per item to load related data, so 100 posts cause 101 queries. Each round trip adds latency. Fix it by loading the related data in one query with a JOIN, or with an ORM's eager loading.

Q: What is a database migration, and why use migrations instead of editing the schema by hand?
A: A migration is a versioned script that changes the schema, like adding a column, and it's kept in version control. Running them in order brings any database, from a teammate's laptop to production, to the same structure. Hand edits drift between environments and can't be reviewed.

Q: What is an ORM, and what are its trade-offs compared with writing SQL?
A: An ORM, like Prisma or Sequelize, maps tables to objects so you query with methods instead of SQL strings. It saves boilerplate and uses parameterized queries by default. The costs are hidden queries like N+1 and less control over complex queries, where raw SQL is clearer.

Q: How should a backend connect to its database, and why use a connection pool?
A: Read the connection string from an environment variable and connect once when the server starts. A connection pool keeps a set of open connections and lends them out, because opening a new connection per request is slow. In Node, pg has Pool.

Q: How do you set up databases for development and production?
A: Use a separate database and separate credentials for each environment, so a bug or a bad test never touches real data. Pick the connection string through environment variables: a git-ignored .env file locally, and the host's secret settings in production. Tests should use their own throwaway database. Run the same migrations in every environment.

Q: Why should database credentials live in environment variables, not in code?
A: Code is committed to version control and shared, so a password in it will leak and stay in the git history. Environment variables, loaded from a git-ignored .env file locally or from the host's secret settings in production, keep secrets out of the repository and let each environment use different credentials.
