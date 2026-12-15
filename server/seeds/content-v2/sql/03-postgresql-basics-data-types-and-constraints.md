# Set: PostgreSQL Basics, Data Types and Constraints
Description: What Postgres is and why teams pick it, how it's organized, choosing column types, primary keys, constraints, foreign key actions, JSONB, soft deletes and timestamps.

Q: What is PostgreSQL, and why is it a common choice for a Node.js backend?
A: PostgreSQL is an open-source relational database known for being reliable and fully ACID. It's free, every major host offers it as a managed service, and it supports extras like JSONB columns. From Node you use the pg library or an ORM like Prisma.

Q: Why might a team choose PostgreSQL over MySQL?
A: Both are solid, so either works for a typical web app. Postgres tends to win on richer data types like JSONB and arrays, and on powerful extensions. MySQL is simple and very widespread. In an interview, name the trade-off rather than claiming one is always better.

Q: In Postgres, what's the difference between a database, a schema and a table?
A: A Postgres server holds several databases, and a connection points at one of them. Inside a database, schemas are namespaces that group tables, and every database starts with one called public. A table lives in a schema, so its full name is schema.table, like public.users.

Q: How would you explore an unfamiliar Postgres database?
A: Connect with psql (or a GUI like pgAdmin or DBeaver) using the connection string. In psql, \l lists databases, \c dbname connects to one, \dt lists tables, \d users shows a table's columns, indexes and foreign keys, and \q quits. Then read the migration files, because they show how the schema got to its current state.

Q: Which column types would you choose for a typical users or orders table?
A: An identity integer or a uuid for the primary key, text for names and emails, boolean for flags, timestamptz for times like created_at, and numeric for money. Then add constraints like NOT NULL and UNIQUE so the database rejects bad data even if the API has a bug.

Q: What's the difference between text and varchar(n) in Postgres?
A: In Postgres they perform the same: varchar(n) is just text with a length check. Use text by default, and varchar(n) or a CHECK (char_length(name) <= 60) when there's a real business limit. Avoid char(n), which pads values with spaces.

Q: Why should you use timestamptz instead of timestamp?
A: timestamptz stores an exact moment in time: Postgres converts it to UTC and back to the session's time zone when you read it. Plain timestamp stores a clock time with no zone, so 9:00 means nothing on its own, and you get bugs once servers, users or daylight saving differ. Use timestamptz for created_at and anything that happened at a moment.

Q: How should you store money in Postgres?
A: Use numeric with a fixed scale, like numeric(12, 2), or store integer cents. Both are exact. Never use real or double precision, because floating-point can't represent values like 0.1 exactly, so totals drift by fractions of a cent. One gotcha in Node: pg returns numeric as a string, so convert it deliberately.

Q: What's the difference between SERIAL, an identity column and a UUID for a primary key?
A: SERIAL is an older Postgres shorthand for an auto-incrementing integer. The modern, standard way is an identity column: id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY. Both give small, fast keys, but they're guessable in URLs (/users/42). A uuid is unguessable and can be generated anywhere, at the cost of bigger indexes.

Q: What constraints can you put on Postgres columns, and why enforce rules in the database as well as the API?
A: NOT NULL requires a value, UNIQUE forbids duplicates, CHECK enforces a condition like CHECK (price >= 0), DEFAULT fills a value, PRIMARY KEY is unique and not null, and FOREIGN KEY points at a real row in another table. API validation can be bypassed by a bug or a script, so constraints keep the data valid no matter what writes it.

Q: What do ON DELETE CASCADE, SET NULL and RESTRICT do on a foreign key?
A: They decide what happens to child rows when the parent is deleted. CASCADE deletes the children too, like deleting a set deletes its cards. SET NULL keeps them but clears the reference. RESTRICT refuses the delete while children exist.

Q: What's the difference between JSON and JSONB, and when would you use a JSONB column?
A: json stores the text exactly as given, while jsonb stores a parsed binary form that is much faster to query and can be indexed. Use jsonb by default. It fits data whose shape varies, like user preferences or webhook payloads. Don't use it to avoid designing tables: fields you filter, join or enforce rules on belong in regular columns.

Q: How would you restrict a Postgres column to a fixed set of values?
A: The simplest way is a CHECK constraint, like CHECK (status IN ('draft', 'published')). An ENUM type also works, but removing a value later is awkward. A lookup table with a foreign key is the most flexible when values need extra data.

Q: Why does Postgres say column "userid" does not exist when you created a column called userId?
A: Postgres folds unquoted names to lowercase, so userId becomes userid. If the column was created with quotes ("userId"), it keeps its capital and you must quote it every time. The convention is lowercase snake_case (user_id, created_at), never quoted, then map to camelCase in JavaScript.

Q: How do you make emails unique regardless of letter case?
A: A plain UNIQUE constraint treats Ana@x.com and ana@x.com as different values. Create a unique index on the lowercased value: CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email)), and query with WHERE lower(email) = lower($1). Another option is the citext type, which is case-insensitive text.

Q: What's the difference between DELETE, TRUNCATE and DROP?
A: DELETE removes the rows that match a WHERE clause; without WHERE it empties the table. TRUNCATE removes every row at once, which is much faster on big tables, and is common for resetting a test database. DROP TABLE removes the table itself, structure and all.

Q: How would you implement a soft delete in PostgreSQL?
A: Add a nullable deleted_at column, and "delete" with UPDATE ... SET deleted_at = now() instead of DELETE. Every normal query then filters WHERE deleted_at IS NULL, which is easy to forget.

Q: How do you keep created_at and updated_at correct in Postgres?
A: created_at is easy: created_at timestamptz NOT NULL DEFAULT now(). Postgres has no automatic on-update column, so for updated_at either set it in every UPDATE (SET name = $1, updated_at = now()), or add a trigger that sets it before each update so it can't be forgotten.
