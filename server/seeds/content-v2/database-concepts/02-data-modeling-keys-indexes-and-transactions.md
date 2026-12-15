# Set: Data Modeling, Keys, Indexes and Transactions
Description: Data modeling, relationship types, keys, normalization, how indexes work and their trade-offs, precomputed values, and transactions.

Q: What is data modeling, and why is it considered hard?
A: Data modeling is deciding what entities your app has, what fields each holds and how they relate, then mapping that onto the database. It's hard because there's rarely one right answer, and fixing a bad model after you have production data is expensive.

Q: What are the three types of relationships between data, with an example of each?
A: One-to-one: each record matches at most one on the other side, like a user and their profile. One-to-many: one record relates to many, like an author and their posts. Many-to-many: both sides relate to many, like students and courses.

Q: What is the difference between a primary key and a foreign key?
A: A primary key uniquely identifies each row in a table. It can't be null or duplicated. A foreign key is a column that refers to another table's primary key, like posts.author_id pointing at users.id, and the database stops you pointing at a row that doesn't exist.

Q: How do you model a one-to-many and a many-to-many relationship in a relational database?
A: For one-to-many, put a foreign key on the many side: each post has an author_id. For many-to-many, add a join table with one foreign key to each side, such as enrollments with student_id and course_id. It can also store data about the link, like an enrollment date.

Q: What is normalization, and what is the opposite approach?
A: Normalization means storing each fact once and linking records by key instead of copying data, like one customers row that orders point to. That avoids having to change the same fact in many places. Denormalization deliberately duplicates data so reads need fewer joins.

Q: What are the first three normal forms, in simple terms?
A: First normal form: every column holds a single value, with no lists in a field. Second: every non-key column depends on the whole primary key. Third: non-key columns depend only on the key, not on each other. In short, each column depends on the key, the whole key, and nothing but the key.

Q: When would you denormalize, and what does it cost?
A: Denormalize when reads far outnumber writes and a join is a measured bottleneck, like copying an author name onto each post. The cost is that every copy must be kept in sync, or they get out of step. Start normalized and denormalize with evidence.

Q: What is precomputed (denormalized) aggregate data, and when is it worth it?
A: It means storing a calculated summary next to what it describes, like an average rating and rating count on a product, instead of recalculating from all the reviews each time. Reads become one cheap lookup. The cost is updating it whenever a review changes, or it goes stale.

Q: How does a database index work, and why does it speed up queries?
A: An index is a separate structure, usually a B-tree, that keeps a column's values sorted with pointers to the rows. Without it, the database checks every row. With it, the database can jump straight to the matches, like the index at the back of a book.

Q: Why not index every column?
A: Indexes aren't free. Each one takes disk and memory, and every insert, update or delete must also update every index on the table, which slows writes. Index the columns you actually filter, join and sort by.

Q: When might an index not be worth adding?
A: On tables that are written often but rarely read, since every write pays for it. On very small tables, where a full scan is already fast. On columns with few distinct values, like a boolean, where the database will usually scan anyway.

Q: What does a unique index do?
A: A unique index makes the database reject any insert or update that would create a duplicate value. It's how you enforce rules like one account per email, and it's safer than checking in application code, which can race when two requests arrive together.

Q: What is a compound index, and why does column order matter?
A: A compound index covers several columns, like (price, rating). It's sorted by the first column, then the second within it. So it helps queries that filter on the first column, but generally not ones that filter only on the second.

Q: How do you decide which indexes to add?
A: Start from your real queries. Find the slow ones, run EXPLAIN and look for full table scans on large tables. Then index the columns used in WHERE, JOIN and ORDER BY, and measure again. Don't guess.

Q: What is a database transaction, and when do you need one?
A: A transaction groups several operations so they all succeed or all roll back. You need one when changes must stay consistent together, like debiting one account and crediting another. If a step fails, no partial change remains.

Q: What are transaction isolation levels, and what problems do they prevent?
A: Isolation levels control how much concurrent transactions can see of each other. Lower levels allow problems like dirty reads, which means seeing uncommitted data. Higher levels prevent more problems, with serializable acting as if transactions ran one at a time, but they're slower. Postgres defaults to read committed.

Q: Do NoSQL databases support transactions?
A: It depends on the database. Most guarantee atomic writes for a single document, which is why related data is often kept in one document. Some, like MongoDB, also offer multi-document transactions. Check what yours promises.
