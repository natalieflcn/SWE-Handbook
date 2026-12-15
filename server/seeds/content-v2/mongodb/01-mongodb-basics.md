# Set: MongoDB Basics and Documents
Description: What MongoDB is, how documents, BSON, collections and ObjectIds work, the 16 MB limit, and the tools around it: Atlas, Compass and Mongoose.

Q: What is MongoDB, and how does it store data?
A: MongoDB is a NoSQL document database. It stores data as JSON-like documents, grouped into collections. Documents can nest objects and arrays, so they map naturally to JavaScript objects.

Q: How do collections and documents compare to tables and rows in SQL?
A: A collection is roughly a table and a document is roughly a row. The difference is that a document can nest objects and arrays, so related data can live in one record instead of being joined. A collection also has no fixed columns by default.

Q: What is BSON, and how is it different from JSON?
A: BSON is Binary JSON, the format MongoDB uses to store documents and send them over the wire. It looks like JSON but is binary, and it adds types JSON doesn't have, such as Date, ObjectId and Decimal128. You write JSON-like objects and the driver converts them to BSON for you.

Q: Do all documents in a collection need the same structure?
A: No. MongoDB doesn't enforce a structure by default, so one document can have fields another lacks. That is flexible, but inconsistent data can creep in, so you add rules with Mongoose schemas or $jsonSchema validation.

Q: What is the _id field, and what is an ObjectId?
A: Every document needs a unique _id, which is its primary key and is always indexed. If you don't supply one, an ObjectId is created automatically. An ObjectId is a 12-byte value, usually shown as a 24-character hex string. You can use your own _id values, such as a string or a number, as long as they are unique within the collection.

Q: Who generates an ObjectId, and what is inside it?
A: The driver usually generates it on the client before the insert. It is 12 bytes: a timestamp, a random value and a counter. Because it starts with a timestamp, ObjectIds sort roughly by creation time, and getTimestamp() gives you the creation date.

Q: What is the maximum size of a MongoDB document, and why does it matter?
A: A single document can be at most 16 MB. It rarely matters for normal records, but it shapes your data model: an array that can grow without limit, such as every comment on a popular post, will eventually hit the cap. In that case you reference the related documents from a separate collection instead of embedding them.

Q: What are embedded documents, and why are they useful?
A: An embedded document is an object or array of objects stored inside another document, like an address inside a user. You read the parent and its related data in one query with no join. The trade-off is duplicated data if the same item is embedded in many places.

Q: What is MongoDB Atlas, and what do you need to set up before connecting to a cluster?
A: Atlas is MongoDB's managed cloud service. It hosts your database cluster and handles backups, scaling and monitoring. Before connecting, you create a database user and add your IP address to the network access list, then use the connection string Atlas gives you.

Q: What is MongoDB Compass, and when would you use it instead of mongosh?
A: Compass is MongoDB's GUI. It lets you browse databases and collections, run filters, edit documents, view indexes and see query performance without writing commands. I use it to explore data and debug quickly. mongosh, the command-line shell, is better for scripts, repeatable commands and anything you want to copy into code or run on a server.

Q: What is Mongoose, and why use it instead of the plain MongoDB driver?
A: Mongoose is an ODM (object data modeling) library for Node.js. It adds schemas, validation, defaults, middleware and populate on top of the driver. MongoDB is flexible about structure, and Mongoose gives your app a defined shape and a place for business rules.

Q: Does MongoDB support joins and transactions?
A: Yes to both. The $lookup aggregation stage does a join between collections, and multi-document transactions work on replica sets. Writes to a single document are always atomic, so modeling related data in one document often removes the need for a transaction.
