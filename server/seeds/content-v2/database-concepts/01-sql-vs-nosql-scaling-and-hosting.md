# Set: SQL vs NoSQL, Scaling and Hosting
Description: Relational vs non-relational databases, ACID, CAP, eventual consistency, scaling, replication, sharding, and where a database runs.

Q: What's the main difference between a relational (SQL) and a non-relational (NoSQL) database?
A: A relational database stores data in tables with a fixed schema, links them with keys and is queried with SQL. NoSQL covers databases that don't use that table model, like document or key-value stores, and they usually allow flexible record shapes. Neither is better in general.

Q: What is a database schema, and how do SQL and NoSQL databases treat it?
A: A schema describes the shape of the data: tables, fields, types and constraints. A relational database enforces it, so a row with a wrong type is rejected. Many NoSQL databases are schema-flexible, which makes changes easy but leaves your code to keep the data consistent.

Q: What are the main types of NoSQL databases, with an example of each?
A: Document stores keep JSON-like documents (MongoDB). Key-value stores map a key to a value and are fast for caching (Redis). Wide-column stores handle huge write volumes (Cassandra). Graph databases store nodes and edges for relationship-heavy data (Neo4j).

Q: When would you choose a relational database, and when a NoSQL one?
A: Choose relational when the data is structured, relationships matter, and you need transactions, like orders or payments. Choose NoSQL when the data shape varies a lot, you need huge scale, or you want something like a cache. Relational is a safe default.

Q: When would you pick PostgreSQL over MongoDB for a project, and when the reverse?
A: I'd pick PostgreSQL when the data is relational and I need joins, constraints and consistency, like users and orders. I'd pick MongoDB when documents are nested, their shape changes often, and they're read and written whole. The data shape should decide.

Q: Do SQL databases scale vertically and NoSQL databases scale horizontally?
A: That's a tendency, not a rule. Relational databases were easiest to scale vertically because joins across machines are hard, and many NoSQL systems were built to scale horizontally. But Postgres can use replicas and sharding, and some NoSQL stores run on one node.

Q: What's the difference between vertical and horizontal scaling?
A: Vertical scaling means giving one machine more CPU, RAM or disk. It's simple, but it has a ceiling and leaves a single point of failure. Horizontal scaling means adding more machines and spreading the load. It scales further, but it adds complexity like data distribution and consistency problems.

Q: What does ACID stand for, and what does each property guarantee?
A: Atomicity: a transaction fully happens or not at all. Consistency: it moves the database from one valid state to another, so constraints still hold. Isolation: concurrent transactions don't see each other's half-finished work. Durability: once committed, data survives a crash.

Q: What does the CAP theorem say?
A: When a network failure splits a distributed database, it can't be both consistent and available. It must choose. A consistent system refuses some requests rather than return stale data. An available one answers everything, even if some data is old.

Q: Is CAP a NoSQL-only idea, and do NoSQL databases always pick availability?
A: No to both. CAP applies to any distributed system, including a replicated Postgres setup. Cassandra leans toward availability, while MongoDB by default favors consistency. A single-node database isn't distributed, so CAP doesn't really apply.

Q: What is eventual consistency, and what does BASE mean?
A: Eventual consistency means replicas will end up with the same value if writes stop, but a read right after a write may return old data. BASE (Basically Available, Soft state, Eventually consistent) is this style, the opposite trade-off to ACID. It suits like-counts, not account balances.

Q: What's the difference between replication and sharding?
A: Replication copies the same data to several nodes. It gives you failover and extra read capacity. Sharding splits the data across nodes, so storage and writes scale out, but cross-shard queries get harder. Real systems often use both.

Q: What problem can replication lag cause, and how do you handle it?
A: A replica can be a little behind the primary. A user who saves a change and then reads from a replica may not see it. A common fix is to read from the primary right after a write.

Q: How do you choose a good shard key?
A: A good shard key spreads data and traffic evenly and matches your common queries. A key that only increases, like a timestamp, sends all new writes to one shard. A hashed user ID is a common choice. Changing the key later is expensive.

Q: What's the difference between a self-hosted and a managed (cloud) database?
A: With a self-hosted database, you run the servers and handle patching, backups and scaling. You get full control, but it costs engineering time. A managed service (Atlas, RDS, Neon) does the operations for you, but costs more and gives you less low-level control.
