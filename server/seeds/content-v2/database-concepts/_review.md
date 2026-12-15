# database-concepts: before and after

32 answers changed, 0 left as they were (not listed).

## SQL vs NoSQL, Scaling and Hosting (01-sql-vs-nosql-scaling-and-hosting.md)

**What's the main difference between a relational (SQL) and a non-relational (NoSQL) database?**

- Before: A relational database stores data in tables of rows and columns, with a schema defined up front and relationships expressed through keys, and you query it with SQL. NoSQL is an umbrella term for databases that don't use that table model, such as document, key-value, wide-column and graph stores. They usually allow flexible record shapes and are designed around specific access patterns or scale needs. Neither is better in general, and many systems use both.
- After: A relational database stores data in tables with a fixed schema, links them with keys and is queried with SQL. NoSQL covers databases that don't use that table model, like document or key-value stores, and they usually allow flexible record shapes. Neither is better in general.

**What is a database schema, and how do SQL and NoSQL databases treat it?**

- Before: A schema describes the shape of the data: which tables or collections exist, which fields they have, their types and constraints. A relational database enforces it on write, so inserting a row with a wrong type or a missing required column fails. Many NoSQL databases are schema-flexible: records in the same collection can have different fields. That makes early changes easy, but your application code, or a validation layer, then has to keep the data consistent.
- After: A schema describes the shape of the data: tables, fields, types and constraints. A relational database enforces it, so a row with a wrong type is rejected. Many NoSQL databases are schema-flexible, which makes changes easy but leaves your code to keep the data consistent.

**What are the main types of NoSQL databases, with an example of each?**

- Before: Document stores keep JSON-like documents (MongoDB, CouchDB). Key-value stores map a key to a value and are very fast for lookups and caching (Redis, DynamoDB). Wide-column stores group data by row key into column families and handle huge write volumes (Cassandra, HBase). Graph databases store nodes and edges and are built for traversing relationships (Neo4j). Pick the type that matches how you read the data.
- After: Document stores keep JSON-like documents (MongoDB). Key-value stores map a key to a value and are fast for caching (Redis). Wide-column stores handle huge write volumes (Cassandra). Graph databases store nodes and edges for relationship-heavy data (Neo4j).

**When would you choose a relational database, and when a NoSQL one?**

- Before: Choose relational when data is structured, relationships matter, and you need strong consistency and transactions, as with orders, payments or user accounts. Choose NoSQL when the data shape varies a lot, when you need very high write throughput or horizontal scale, or when one access pattern dominates, such as a cache, a session store or a feed. A relational database is a safe default. Reach for NoSQL when you can name the specific need it meets.
- After: Choose relational when the data is structured, relationships matter, and you need transactions, like orders or payments. Choose NoSQL when the data shape varies a lot, you need huge scale, or you want something like a cache. Relational is a safe default.

**When would you pick PostgreSQL over MongoDB for a project, and when the reverse?**

- Before: I'd pick PostgreSQL when the data is relational, I need joins across tables, constraints and strong consistency, as with users, orders and payments. I'd pick MongoDB when documents are nested or their shape changes often, and they're mostly read and written whole. The old claim that MongoDB is for heavy writes and Postgres isn't is oversimplified: Postgres handles heavy writes well and scales reads with replicas, and MongoDB has had multi-document transactions since 4.0. The data shape should decide.
- After: I'd pick PostgreSQL when the data is relational and I need joins, constraints and consistency, like users and orders. I'd pick MongoDB when documents are nested, their shape changes often, and they're read and written whole. The data shape should decide.

**Do SQL databases scale vertically and NoSQL databases scale horizontally?**

- Before: That's a tendency, not a rule. Traditional relational databases were easiest to scale vertically because joins and transactions across machines are hard, while many NoSQL systems were designed for horizontal scaling from the start. But Postgres and MySQL scale reads with replicas and can be sharded (Citus, Vitess), and some NoSQL stores, like Redis in a basic setup, run on a single node. In an interview, say what each system supports instead of repeating the slogan.
- After: That's a tendency, not a rule. Relational databases were easiest to scale vertically because joins across machines are hard, and many NoSQL systems were built to scale horizontally. But Postgres can use replicas and sharding, and some NoSQL stores run on one node.

**What's the difference between vertical and horizontal scaling?**

- Before: Vertical scaling means giving one machine more CPU, RAM or faster disks. It is simple, since your application doesn't change, but it has a hard ceiling, costs more per step and leaves a single point of failure. Horizontal scaling means adding more machines and spreading the load across them. It scales further and survives machine failures, but it adds complexity: data distribution, network failures and consistency problems.
- After: Vertical scaling means giving one machine more CPU, RAM or disk. It's simple, but it has a ceiling and leaves a single point of failure. Horizontal scaling means adding more machines and spreading the load. It scales further, but it adds complexity like data distribution and consistency problems.

**What does ACID stand for, and what does each property guarantee?**

- Before: Atomicity: a transaction either fully happens or not at all. Consistency: a transaction moves the database from one valid state to another, so constraints such as foreign keys and unique rules always hold. Isolation: concurrent transactions don't see each other's half-finished work. Durability: once committed, data survives a crash, usually because it was written to a log on disk. Relational databases are known for ACID, but some NoSQL databases offer it too.
- After: Atomicity: a transaction fully happens or not at all. Consistency: it moves the database from one valid state to another, so constraints still hold. Isolation: concurrent transactions don't see each other's half-finished work. Durability: once committed, data survives a crash.

**What does the CAP theorem say?**

- Before: CAP says that when a network partition splits a distributed database, it can't be both fully consistent and fully available. It must choose. A consistent (CP) system refuses or delays some requests rather than return stale data. An available (AP) system answers every request, even if some nodes return older data. Partitions can't be avoided in a real network, so the choice is really between C and A during a partition. When there is no partition, you can have both.
- After: When a network failure splits a distributed database, it can't be both consistent and available. It must choose. A consistent system refuses some requests rather than return stale data. An available one answers everything, even if some data is old.

**Is CAP a NoSQL-only idea, and do NoSQL databases always pick availability?**

- Before: No to both. CAP applies to any distributed system, including a replicated Postgres cluster. Its CP or AP label also isn't fixed by the SQL/NoSQL split. Cassandra and DynamoDB lean toward availability, and often let you tune it per query. MongoDB by default favors consistency, since writes and reads go through the primary. A single-node database isn't distributed, so CAP doesn't really apply to it.
- After: No to both. CAP applies to any distributed system, including a replicated Postgres setup. Cassandra leans toward availability, while MongoDB by default favors consistency. A single-node database isn't distributed, so CAP doesn't really apply.

**What is eventual consistency, and what does BASE mean?**

- Before: Eventual consistency means that if no new writes arrive, all replicas will converge to the same value, but a read right after a write may return old data. BASE describes this style: Basically Available, Soft state, Eventually consistent. It's the opposite trade-off to ACID, giving up immediate consistency for availability and speed. It works for things like like-counts or feeds, where slightly stale data is fine, and badly for account balances.
- After: Eventual consistency means replicas will end up with the same value if writes stop, but a read right after a write may return old data. BASE (Basically Available, Soft state, Eventually consistent) is this style, the opposite trade-off to ACID. It suits like-counts, not account balances.

**What's the difference between replication and sharding?**

- Before: Replication copies the same data to several nodes. It gives you redundancy, failover and extra read capacity, but every node still holds all the data, so it doesn't help write capacity much. Sharding splits the data into pieces, each stored on a different node, so both storage and writes scale out. Real systems usually do both: each shard is replicated. Sharding makes cross-shard queries and transactions harder.
- After: Replication copies the same data to several nodes. It gives you failover and extra read capacity. Sharding splits the data across nodes, so storage and writes scale out, but cross-shard queries get harder. Real systems often use both.

**What problem can replication lag cause, and how do you handle it?**

- Before: With asynchronous replication, a replica can be a little behind the primary. A user who saves a change and then reads from a replica may not see it, which is the read-your-own-writes problem. Common fixes are to read from the primary right after a write, to route a user's reads to the primary for a short time, or to use synchronous replication where the extra write latency is acceptable.
- After: A replica can be a little behind the primary. A user who saves a change and then reads from a replica may not see it. A common fix is to read from the primary right after a write.

**How do you choose a good shard key?**

- Before: A good shard key spreads data and traffic evenly and matches your common queries, so most requests hit one shard. A monotonically increasing key like a timestamp or auto-increment ID sends all new writes to one shard, creating a hot spot. A low-cardinality key, like country, can leave a few shards huge. A hashed user ID is a common choice. Changing the key later is expensive, so decide early.
- After: A good shard key spreads data and traffic evenly and matches your common queries. A key that only increases, like a timestamp, sends all new writes to one shard. A hashed user ID is a common choice. Changing the key later is expensive.

**What's the difference between a self-hosted and a managed (cloud) database?**

- Before: With a self-hosted database, you or your company run the servers or VMs and handle installation, patching, backups, monitoring, failover and scaling. You get full control and can be cheaper at large scale, but it costs engineering time. A managed service (Atlas, RDS, Cloud SQL, Neon) has the provider do the operations and often offers automated backups, scaling and high availability. You pay more per unit and give up some low-level control.
- After: With a self-hosted database, you run the servers and handle patching, backups and scaling. You get full control, but it costs engineering time. A managed service (Atlas, RDS, Neon) does the operations for you, but costs more and gives you less low-level control.

## Data Modeling, Keys, Indexes and Transactions (02-data-modeling-keys-indexes-and-transactions.md)

**What is data modeling, and why is it considered hard?**

- Before: Data modeling is deciding what entities your application has, which fields each one holds and how they relate, then mapping that onto the database's structures. It's hard because there's rarely one right answer. The model depends on how the data will be read and written, and it affects query speed, consistency and how easy later changes will be. Fixing a bad model after you have production data is expensive.
- After: Data modeling is deciding what entities your app has, what fields each holds and how they relate, then mapping that onto the database. It's hard because there's rarely one right answer, and fixing a bad model after you have production data is expensive.

**What are the three types of relationships between data, with an example of each?**

- Before: One-to-one: each record matches at most one record on the other side, like a user and their profile. One-to-many: one record relates to many on the other side, like an author and their posts, where each post has one author. Many-to-many: records on both sides relate to many on the other, like students and courses. Knowing the type tells you how to store the link.
- After: One-to-one: each record matches at most one on the other side, like a user and their profile. One-to-many: one record relates to many, like an author and their posts. Many-to-many: both sides relate to many, like students and courses.

**What is the difference between a primary key and a foreign key?**

- Before: A primary key uniquely identifies each row in a table. It can't be null or duplicated, and the database indexes it automatically. A foreign key is a column in one table that refers to the primary key of another, which links the rows, such as posts.author_id pointing at users.id. The database enforces it, so you can't point at a row that doesn't exist, and it decides what happens on delete, such as cascade or restrict.
- After: A primary key uniquely identifies each row in a table. It can't be null or duplicated. A foreign key is a column that refers to another table's primary key, like posts.author_id pointing at users.id, and the database stops you pointing at a row that doesn't exist.

**How do you model a one-to-many and a many-to-many relationship in a relational database?**

- Before: For one-to-many, put a foreign key on the many side: each post has an author_id. For many-to-many, a single foreign key isn't enough, so you add a join table (also called a junction table) that holds one foreign key to each side, such as enrollments with student_id and course_id. Often the pair of keys is the primary key, which also prevents duplicate links, and the table can store data about the link itself, like an enrollment date.
- After: For one-to-many, put a foreign key on the many side: each post has an author_id. For many-to-many, add a join table with one foreign key to each side, such as enrollments with student_id and course_id. It can also store data about the link, like an enrollment date.

**What is normalization, and what is the opposite approach?**

- Before: Normalization means storing each fact once and linking related records by key instead of copying data, for example keeping a customer's address in one customers row that orders point to. It prevents update anomalies, where one change must be made in many places, and saves space. Denormalization deliberately duplicates or combines data so reads need fewer joins or lookups. Normalizing is about how much you duplicate. It doesn't decide how records are linked, since in a relational database the link is a foreign key.
- After: Normalization means storing each fact once and linking records by key instead of copying data, like one customers row that orders point to. That avoids having to change the same fact in many places. Denormalization deliberately duplicates data so reads need fewer joins.

**What are the first three normal forms, in simple terms?**

- Before: First normal form: every column holds a single atomic value and there are no repeating groups, so no comma-separated lists in a field. Second normal form: on top of that, every non-key column depends on the whole primary key, which matters when the key has several columns. Third normal form: non-key columns depend only on the key and not on other non-key columns, so a zip code and its city shouldn't both be stored on the same row. A common summary is that each column depends on the key, the whole key, and nothing but the key.
- After: First normal form: every column holds a single value, with no lists in a field. Second: every non-key column depends on the whole primary key. Third: non-key columns depend only on the key, not on each other. In short, each column depends on the key, the whole key, and nothing but the key.

**When would you denormalize, and what does it cost?**

- Before: Denormalize when reads are much more frequent than writes and a join or lookup has become a measured bottleneck, or when your database handles joins poorly, as many document and key-value stores do. Examples are copying an author name onto each post, or storing an order total on the order. The cost is that every copy must be kept in sync, so updates are more complex and bugs can leave the copies inconsistent. Start normalized and denormalize with evidence.
- After: Denormalize when reads far outnumber writes and a join is a measured bottleneck, like copying an author name onto each post. The cost is that every copy must be kept in sync, or they get out of step. Start normalized and denormalize with evidence.

**What is precomputed (denormalized) aggregate data, and when is it worth it?**

- Before: It means storing a calculated summary next to the thing it describes, such as an average rating and a rating count on a product, instead of calculating it from all the reviews on every request. Reads become one cheap lookup. The cost is that you must update it whenever a review is added, changed or deleted, ideally atomically in the same transaction, or a trigger or job, otherwise it drifts out of date. It's worth it for values that are read often and expensive to compute.
- After: It means storing a calculated summary next to what it describes, like an average rating and rating count on a product, instead of recalculating from all the reviews each time. Reads become one cheap lookup. The cost is updating it whenever a review changes, or it goes stale.

**How does a database index work, and why does it speed up queries?**

- Before: An index is a separate data structure, most often a B-tree, that keeps the values of one or more columns in sorted order with pointers to the rows. Without it, the database does a full scan, checking every row. With it, the database walks the tree in logarithmic time to find matching entries, and it can also return sorted results or ranges without sorting. Think of the index at the back of a book.
- After: An index is a separate structure, usually a B-tree, that keeps a column's values sorted with pointers to the rows. Without it, the database checks every row. With it, the database can jump straight to the matches, like the index at the back of a book.

**Why not index every column?**

- Before: Indexes aren't free. Each one takes disk and memory, and every insert, update or delete must also update every index on that table, which slows writes. Too many indexes also give the query planner more to consider, and unused ones are just overhead. Index the columns you actually filter, join and sort by, check that queries use them, and remove the ones that don't help.
- After: Indexes aren't free. Each one takes disk and memory, and every insert, update or delete must also update every index on the table, which slows writes. Index the columns you actually filter, join and sort by.

**When might an index not be worth adding?**

- Before: On tables that are written very often but rarely read, since you pay on every write for little benefit. On very small tables, where a full scan is already fast. On low-selectivity columns, such as a boolean where half the rows match, because the database will usually scan anyway. An index also doesn't help when a query wraps the column in a function or uses a leading wildcard such as LIKE '%abc'.
- After: On tables that are written often but rarely read, since every write pays for it. On very small tables, where a full scan is already fast. On columns with few distinct values, like a boolean, where the database will usually scan anyway.

**What does a unique index do?**

- Before: A unique index makes the database reject any insert or update that would create a duplicate value in that column, or combination of columns. It's how you enforce rules like one account per email, and it's safer than checking in application code, which can race when two requests arrive at once. A primary key is effectively a unique index that also disallows nulls. Handle the resulting error in your code, for example by returning a clear 409 response.
- After: A unique index makes the database reject any insert or update that would create a duplicate value. It's how you enforce rules like one account per email, and it's safer than checking in application code, which can race when two requests arrive together.

**What is a compound index, and why does column order matter?**

- Before: A compound (composite) index covers several columns in one structure, like (price, rating). It's sorted by the first column, then by the second within equal first values. So it helps queries that filter on the first column, or on both, but generally not queries that filter only on the second. Put equality-filtered and more selective columns first, and match the sort direction if you sort on both. It's often better than two separate single-column indexes.
- After: A compound index covers several columns, like (price, rating). It's sorted by the first column, then the second within it. So it helps queries that filter on the first column, but generally not ones that filter only on the second.

**How do you decide which indexes to add?**

- Before: Start from your real queries. Find the slow ones, run the database's query-plan tool (EXPLAIN in Postgres and MySQL) and look for full table scans on large tables. Then add an index on the columns used in WHERE, JOIN and ORDER BY, and compare the plan and timing again. Foreign key columns are common candidates, since some databases, Postgres included, don't index them automatically. Don't guess: measure before and after.
- After: Start from your real queries. Find the slow ones, run EXPLAIN and look for full table scans on large tables. Then index the columns used in WHERE, JOIN and ORDER BY, and measure again. Don't guess.

**What is a database transaction, and when do you need one?**

- Before: A transaction groups several operations into one unit that either all succeed or all roll back, with ACID guarantees. You need one whenever several changes must stay consistent together, such as moving money by debiting one account and crediting another, or creating an order and reducing stock. If any step fails, you roll back and no partial change remains. Keep transactions short, because they hold locks and resources.
- After: A transaction groups several operations so they all succeed or all roll back. You need one when changes must stay consistent together, like debiting one account and crediting another. If a step fails, no partial change remains.

**What are transaction isolation levels, and what problems do they prevent?**

- Before: Isolation levels control how much concurrent transactions can see of each other. Read uncommitted allows dirty reads, which means seeing uncommitted data. Read committed prevents that but allows non-repeatable reads, where the same row changes between two reads. Repeatable read fixes that, though phantom rows, which are new rows matching a query, may still appear in some databases. Serializable behaves as if transactions ran one at a time, but it is the slowest and can force retries. Postgres defaults to read committed.
- After: Isolation levels control how much concurrent transactions can see of each other. Lower levels allow problems like dirty reads, which means seeing uncommitted data. Higher levels prevent more problems, with serializable acting as if transactions ran one at a time, but they're slower. Postgres defaults to read committed.

**Do NoSQL databases support transactions?**

- Before: It depends on the database. Most guarantee atomic writes for a single record or document, which is why the data model often puts related data in one document. Many modern ones, such as MongoDB, also offer multi-document transactions, and some distributed stores have limited or no cross-node transactions. They tend to cost more performance than single-record writes, so check what your database promises before you rely on it.
- After: It depends on the database. Most guarantee atomic writes for a single document, which is why related data is often kept in one document. Some, like MongoDB, also offer multi-document transactions. Check what yours promises.

