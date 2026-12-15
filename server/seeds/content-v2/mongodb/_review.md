# mongodb: before and after

123 answers changed, 15 left as they were (not listed).

## MongoDB Basics and Documents (01-mongodb-basics.md)

**What is MongoDB, and how does it store data?**

- Before: MongoDB is a NoSQL document database. It stores data as documents, which are JSON-like objects with fields and values, grouped into collections inside a database. Documents can hold nested objects and arrays, and documents in the same collection can have different fields. This maps naturally to JavaScript objects, so there is little translation between your code and the stored data.
- After: MongoDB is a NoSQL document database. It stores data as JSON-like documents, grouped into collections. Documents can nest objects and arrays, so they map naturally to JavaScript objects.

**How do collections and documents compare to tables and rows in SQL?**

- Before: A collection is roughly a table and a document is roughly a row, but the comparison stops there. A document can nest objects and arrays, so related data can live in one record instead of being joined from several tables. A collection also has no fixed columns unless you add validation rules. Joins exist through $lookup, but they are not the main way you model data in MongoDB.
- After: A collection is roughly a table and a document is roughly a row. The difference is that a document can nest objects and arrays, so related data can live in one record instead of being joined. A collection also has no fixed columns by default.

**What is BSON, and how is it different from JSON?**

- Before: BSON is Binary JSON, the format MongoDB uses to store documents and send them over the wire. It looks like JSON but is binary, with length prefixes and type tags that let the server skip over fields without parsing text, so it is quick to traverse. It is not always smaller than JSON, and often it is larger. It also adds types JSON doesn't have, such as Date, ObjectId, Int32, Int64, Decimal128 and binary data. You write documents as JSON-like objects and the driver converts them to BSON for you.
- After: BSON is Binary JSON, the format MongoDB uses to store documents and send them over the wire. It looks like JSON but is binary, and it adds types JSON doesn't have, such as Date, ObjectId and Decimal128. You write JSON-like objects and the driver converts them to BSON for you.

**Do all documents in a collection need the same structure?**

- Before: No. MongoDB doesn't enforce a structure by default, so one document can have fields another lacks. That flexibility helps when data evolves, but it also lets inconsistent data creep in. You can enforce rules in the database with $jsonSchema validation, or in the application with Mongoose schemas. In practice, most apps keep documents in a collection consistently shaped.
- After: No. MongoDB doesn't enforce a structure by default, so one document can have fields another lacks. That is flexible, but inconsistent data can creep in, so you add rules with Mongoose schemas or $jsonSchema validation.

**Who generates an ObjectId, and what is inside it?**

- Before: The driver usually generates it on the client before the insert, though the server will create one if none arrives. It is 12 bytes: a 4-byte timestamp in seconds, a 5-byte random value per process, and a 3-byte incrementing counter. Because it starts with a timestamp, ObjectIds sort roughly by creation time, and you can read the creation date from one with getTimestamp().
- After: The driver usually generates it on the client before the insert. It is 12 bytes: a timestamp, a random value and a counter. Because it starts with a timestamp, ObjectIds sort roughly by creation time, and getTimestamp() gives you the creation date.

**What are embedded documents, and why are they useful?**

- Before: An embedded document is an object or array of objects stored inside another document, like an address inside a user. Its main benefit is that you read the parent and its related data in one query with no join, which makes reads fast. The trade-offs are duplicated data if the same item is embedded in many places, and larger documents to rewrite on every update.
- After: An embedded document is an object or array of objects stored inside another document, like an address inside a user. You read the parent and its related data in one query with no join. The trade-off is duplicated data if the same item is embedded in many places.

**What is MongoDB Atlas, and what do you need to set up before connecting to a cluster?**

- Before: Atlas is MongoDB's managed cloud service. It hosts clusters for you and handles backups, scaling, monitoring and security. A cluster is a hosted deployment of your database, usually a replica set. Before your app can connect, you create a database user with a username and password, and add your IP address to the network access list. Then you connect with the connection string Atlas gives you.
- After: Atlas is MongoDB's managed cloud service. It hosts your database cluster and handles backups, scaling and monitoring. Before connecting, you create a database user and add your IP address to the network access list, then use the connection string Atlas gives you.

**What is Mongoose, and why use it instead of the plain MongoDB driver?**

- Before: Mongoose is an ODM (object data modeling) library for Node.js. On top of the driver, it adds schemas, type casting, validation, defaults, middleware hooks, virtuals, populate and a chainable query API. MongoDB itself is flexible about structure, and Mongoose gives your app a defined shape and a place for business rules. The cost is extra overhead and another layer to learn, so simple scripts may use the driver directly.
- After: Mongoose is an ODM (object data modeling) library for Node.js. It adds schemas, validation, defaults, middleware and populate on top of the driver. MongoDB is flexible about structure, and Mongoose gives your app a defined shape and a place for business rules.

**Does MongoDB support joins and transactions?**

- Before: Yes to both, with limits. The $lookup aggregation stage does a left outer join between collections, but it is slower than reading an embedded document. Since version 4.0, multi-document ACID transactions work on replica sets. Writes to a single document are always atomic, which is why modeling related data inside one document often removes the need for a transaction.
- After: Yes to both. The $lookup aggregation stage does a join between collections, and multi-document transactions work on replica sets. Writes to a single document are always atomic, so modeling related data in one document often removes the need for a transaction.

## MongoDB Shell, CRUD and Query Operators (02-shell-crud-and-query-operators.md)

**How do you start the MongoDB shell, and how do you move between databases?**

- Before: Run mongosh with a connection string to start the shell. Inside it, use dbName switches to a database, show dbs lists databases that contain data, show collections lists the current database's collections, and db shows the current one. quit() or exit leaves the shell. A database that doesn't exist yet is only created when you first write data to it, so use alone creates nothing.
- After: Run mongosh with a connection string. Inside it, use dbName switches to a database, show dbs lists databases, show collections lists the collections, and db shows the current database. A database is only created when you first write data to it, so use alone creates nothing.

**How do you insert one document or many?**

- Before: Use db.collection.insertOne({ ... }) for one document and db.collection.insertMany([{ ... }, { ... }]) for several in one call. Both return the generated _id values. The collection is created automatically on the first insert. insertMany is ordered by default, so it stops at the first error; pass { ordered: false } to continue past failures and insert the valid documents.
- After: Use db.collection.insertOne({ ... }) for one document and db.collection.insertMany([{ ... }, { ... }]) for several in one call. Both return the generated _id values, and the collection is created automatically on the first insert. insertMany stops at the first error by default; pass { ordered: false } to keep going.

**How do you read documents with find and findOne?**

- Before: db.collection.find(filter) returns a cursor over all documents that match the filter, and find() with no argument matches everything. findOne(filter) returns just the first match as a document, or null. A filter like { role: 'admin' } matches on equal field values. If many documents match, find returns all of them, and the shell prints the first 20 and lets you iterate for more.
- After: db.collection.find(filter) returns a cursor over all documents that match the filter, and find() with no argument matches everything. findOne(filter) returns just the first match as a document, or null. A filter like { role: 'admin' } matches on equal field values.

**How do you write an AND query and an OR query?**

- Before: AND is the default. Put several fields in one filter object and all must match: find({ difficulty: 'easy', price: { $lt: 500 } }). Use $and: [ {...}, {...} ] when you need two conditions on the same key. For OR, use find({ $or: [ { price: { $lt: 100 } }, { rating: { $gt: 4.5 } } ] }). A common mistake is passing the second condition as a second argument to find, which is the projection, not a filter.
- After: AND is the default: put several fields in one filter and all must match, like find({ difficulty: 'easy', price: { $lt: 500 } }). For OR, use find({ $or: [ { price: { $lt: 100 } }, { rating: { $gt: 4.5 } } ] }). A common mistake is passing a second condition as a second argument to find, which is the projection, not a filter.

**How do you query nested fields and arrays?**

- Before: Use dot notation in quotes for nested fields: find({ 'address.city': 'Paris' }). For an array field, find({ tags: 'sql' }) matches documents where the array contains that value. Use $in for any of several values, $all for all of them, and $elemMatch when several conditions must hold on the same array element. Dot notation also reaches array elements by index, such as 'locations.0.day'.
- After: Use dot notation in quotes for nested fields: find({ 'address.city': 'Paris' }). For an array field, find({ tags: 'sql' }) matches documents where the array contains that value. Use $in for any of several values, $all for all of them, and $elemMatch when several conditions must hold on the same array element.

**What is projection, and how do you use it?**

- Before: Projection is the second argument to find and chooses which fields come back. { name: 1, price: 1 } returns only those fields plus _id, and { password: 0 } returns everything except that field. You can't mix inclusion and exclusion in one projection, except that _id can always be excluded with _id: 0. Projecting fewer fields reduces the data sent over the network.
- After: Projection is the second argument to find and chooses which fields come back. { name: 1, price: 1 } returns only those fields plus _id, and { password: 0 } returns everything except that field. You can't mix including and excluding, except for _id.

**How do you sort, limit and skip results in MongoDB?**

- Before: Chain them on the cursor: db.tours.find().sort({ price: 1 }).skip(20).limit(10). Sort with 1 for ascending and -1 for descending. Skip and limit give you pagination. Skip gets slower with large offsets because MongoDB still walks past the skipped documents, so for deep pages a range query on an indexed field, such as _id greater than the last one seen, scales better.
- After: Chain them on the cursor: db.tours.find().sort({ price: 1 }).skip(20).limit(10). Sort with 1 for ascending and -1 for descending. Skip and limit give you pagination, but skip gets slower with large offsets because MongoDB still walks past the skipped documents.

**How do you update documents, and what does $set do?**

- Before: updateOne(filter, update) changes the first matching document, and updateMany(filter, update) changes all matches. The update must use operators, and $set sets given fields, adding any that don't exist yet and leaving the rest untouched: updateOne({ _id: id }, { $set: { price: 599 } }). Other useful operators are $inc to add to a number, $unset to remove a field, $push to add to an array and $pull to remove from one.
- After: updateOne(filter, update) changes the first match and updateMany changes all matches. $set sets the fields you give and leaves the rest untouched: updateOne({ _id: id }, { $set: { price: 599 } }). Other operators include $inc, $unset, $push and $pull.

**What does upsert do in an update?**

- Before: Upsert means update or insert. With { upsert: true } as the third argument, MongoDB updates the matching document, or inserts a new one built from the filter and the update if nothing matches. It is useful for idempotent writes like counters or "create if missing". Pair it with a unique index on the filter field, so concurrent upserts can't create duplicates.
- After: Upsert means update or insert. With { upsert: true } as the third argument, MongoDB updates the matching document, or inserts a new one built from the filter and the update if nothing matches. It is useful for "create if missing" writes.

**What's the difference between updateOne and replaceOne?**

- Before: updateOne changes only the fields you name through operators like $set and keeps everything else. replaceOne(filter, newDoc) swaps the whole document for the replacement document you pass, keeping only the _id. The second argument is a plain document, not { $set: ... }. Fields not in the replacement are lost. There is no replaceMany: replacement targets one document, so updateMany is the bulk option.
- After: updateOne changes only the fields you name through operators like $set and keeps everything else. replaceOne(filter, newDoc) swaps the whole document for the one you pass, keeping only the _id, so any fields not in the replacement are lost.

**How do you delete documents in MongoDB?**

- Before: deleteOne(filter) removes the first match and deleteMany(filter) removes all matches. Both return a count of deleted documents. deleteMany({}) removes every document in the collection but keeps the collection and its indexes, while drop() removes the collection itself. Deletes can't be undone without a backup, so check the filter with find first, especially in production.
- After: deleteOne(filter) removes the first match and deleteMany(filter) removes all matches. deleteMany({}) empties the collection but keeps it, while drop() removes the collection itself. Deletes can't be undone without a backup, so check the filter with find first.

## Mongoose Schemas and Models (03-mongoose-schemas-and-models.md)

**How do you connect to MongoDB with Mongoose, and why start the server after the connection?**

- Before: Call await mongoose.connect(uri), which returns a promise, so wrap it in an async function and handle errors with try/catch. Start app.listen after it resolves, or exit the process if it fails. That way the server never accepts requests it can't serve because the database is down. Mongoose also buffers commands issued before connecting, which can hide a failed connection as slow timeouts. Connect once at startup: Mongoose keeps a built-in connection pool that all queries share.
- After: Call await mongoose.connect(uri), which returns a promise, so wrap it in an async function and handle errors with try/catch. Start app.listen after it resolves, or exit if it fails, so the server never accepts requests it can't serve. Connect once at startup, and all queries share that connection.

**What's the difference between a Mongoose schema and a model?**

- Before: A schema describes the shape of documents: field names, types, defaults, validators and options. A model is the class compiled from a schema with mongoose.model('Tour', tourSchema), and it is what you use to query and save: Tour.find(), Tour.create(), new Tour(data). An instance of a model is a document. The schema defines the rules, and the model is the interface to one collection.
- After: A schema describes the shape of documents: field names, types, defaults and validators. A model is compiled from a schema with mongoose.model('Tour', tourSchema), and it is what you use to query and save: Tour.find(), Tour.create().

**How does Mongoose pick the collection name for a model?**

- Before: Mongoose lowercases and pluralizes the model name, so mongoose.model('User', schema) uses the users collection. It is Mongoose that does this, not MongoDB. If you want a different name, pass it as the third argument to mongoose.model or set the collection option on the schema. By convention, model variables and names start with a capital letter, like Tour and User.
- After: Mongoose lowercases and pluralizes the model name, so mongoose.model('User', schema) uses the users collection. To use a different name, pass it as the third argument to mongoose.model.

**Why do schema fields have types?**

- Before: Types tell Mongoose how to store and cast a field. Common types are String, Number, Boolean, Date, ObjectId, Buffer, Map, Mixed and arrays like [String]. Mongoose tries to cast incoming values, so the string '42' becomes the number 42 for a Number field, and it throws a validation or cast error if it can't, such as 'abc'. That gives you predictable data from loosely typed input.
- After: Types tell Mongoose how to store and cast a field. Common ones are String, Number, Boolean, Date and ObjectId. Mongoose casts the string '42' to the number 42 for a Number field, and throws a cast error for something like 'abc'.

**How do you define nested objects, arrays and subdocuments in a schema?**

- Before: A plain nested object, like address: { city: String, zip: String }, is stored inside the document but has no _id of its own. An array of types, like tags: [String], stores a list. An array of schemas, like comments: [commentSchema], creates subdocuments, and each one gets its own _id and its own validation and middleware. Use subdocuments when the embedded items need independent identity.
- After: A nested object like address: { city: String } is stored inside the document with no _id of its own. An array of types like tags: [String] stores a list. An array of schemas like comments: [commentSchema] creates subdocuments, each with its own _id.

**How do you set default values, and why use them?**

- Before: Add a default to the field: createdAt: { type: Date, default: Date.now }. Pass the function itself, not Date.now(), so it runs for each new document instead of once at startup. Defaults apply when the field is undefined at creation, which keeps documents consistently shaped and means clients don't have to send every field. Existing documents in the database aren't changed: Mongoose fills the default in when it loads one, but the stored document only gets the value after you save it.
- After: Add a default to the field: createdAt: { type: Date, default: Date.now }. Pass the function itself, not Date.now(), so it runs for each new document instead of once at startup. Defaults apply when the field is undefined at creation, so clients don't have to send every field.

**What happens to fields that aren't in the schema?**

- Before: By default, Mongoose runs in strict mode and silently drops fields that aren't in the schema when you create or save a document. That protects the collection from unexpected data, such as a client sending role: 'admin' in a request body. You can set strict: 'throw' to raise an error instead, or strict: false to store them. Strict mode is not a replacement for filtering request bodies on sensitive routes.
- After: By default, Mongoose runs in strict mode and silently drops fields that aren't in the schema. That protects the collection from unexpected data, such as a client sending role: 'admin' in a request body. Set strict: 'throw' to raise an error instead.

**What does the timestamps option do?**

- Before: Passing { timestamps: true } as a schema option makes Mongoose add createdAt and updatedAt date fields and maintain them for you. createdAt is set on insert and updatedAt on every save and on update calls that go through Mongoose. It replaces hand-written createdAt defaults and pre-save hooks for updatedAt. The field names can be customized, like timestamps: { createdAt: 'created' }.
- After: Passing { timestamps: true } as a schema option makes Mongoose add createdAt and updatedAt date fields and maintain them for you. createdAt is set on insert and updatedAt each time the document is updated. It replaces hand-written createdAt defaults and pre-save hooks.

**What does mongoose.model('User', userSchema) return, and what happens if you call it twice with the same name?**

- Before: It returns the compiled model class for that schema and registers it under the given name. Calling it a second time with the same name and a different schema throws an OverwriteModelError. This happens most often with hot reloading or when a file is imported through two paths. Exporting the model once from its own module, and importing that, avoids the problem.
- After: It returns the compiled model class and registers it under that name. Calling it again with the same name and a different schema throws an OverwriteModelError. Exporting the model once from its own module and importing it avoids the problem.

**What is a schema option, and which ones come up most?**

- Before: Schema options are the second argument to new Schema(definition, options). The common ones are timestamps, toJSON and toObject with virtuals: true to include virtuals in output, strict, collection to name the collection, and _id: false to skip _id on subdocuments. versionKey: false removes the __v field Mongoose adds for array versioning, though it is usually left alone.
- After: Schema options are the second argument to new Schema(definition, options). The common ones are timestamps, strict, collection to name the collection, and toJSON and toObject with virtuals: true to include virtuals in the output.

**What is the __v field in Mongoose documents?**

- Before: It is the version key, which Mongoose adds to every document. It tracks changes to arrays so that concurrent edits to array positions can be detected and conflicts avoided. It is an internal detail, so many APIs hide it with select: false on the field or with a '-__v' selection. You can turn it off with the versionKey: false schema option, but then you lose that protection.
- After: It is the version key, which Mongoose adds to every document. It helps Mongoose detect conflicting changes to arrays. It is an internal detail, so many APIs hide it with select: false on the field or a '-__v' selection.

## Mongoose Validation and Field Options (04-mongoose-validation-and-field-options.md)

**What is validation in Mongoose, and when does it run?**

- Before: Validation checks a document against the rules in its schema, such as required fields, ranges and allowed values, before Mongoose writes it. It runs automatically on save() and create(). It does not run on most update methods unless you ask for it, and it can't catch problems that aren't in the schema. If a rule fails, Mongoose rejects with a ValidationError that lists each failing field.
- After: Validation checks a document against the rules in its schema, such as required fields and ranges, before Mongoose writes it. It runs automatically on save() and create(), but not on most update methods unless you ask. A failure rejects with a ValidationError.

**What built-in validators does Mongoose have?**

- Before: required works on any type. min and max apply to numbers and dates. minlength, maxlength, match (a regex) and enum apply to strings, and enum restricts a value to a list, such as ['easy', 'medium', 'difficult']. Each takes either the value or an array with a custom error message: min: [1, 'Rating must be at least 1']. trim, lowercase and uppercase on strings are setters, not validators.
- After: required works on any type. min and max apply to numbers and dates. minlength, maxlength, match (a regex) and enum apply to strings, and enum restricts a value to a list, such as ['easy', 'medium', 'difficult']. Each can take an array with a custom error message: min: [1, 'Rating must be at least 1'].

**How do you write a custom validator?**

- Before: Add a validate property with a function that returns true if the value is valid: validate: { validator: function (v) { return v.length > 0; }, message: 'Cannot be empty' }. You can use a library such as validator.js for checks like isEmail. For a regular function, this is the document being saved, so a validator can compare fields, but that is not true on update queries. Async validators can return a promise.
- After: Add a validate property with a function that returns true if the value is valid: validate: { validator: function (v) { return v.length > 0; }, message: 'Cannot be empty' }. With a regular function, this is the document being saved, so a validator can compare fields. A library such as validator.js has ready-made checks like isEmail.

**Why do validators not run on findByIdAndUpdate, and how do you fix it?**

- Before: Update methods like findByIdAndUpdate and updateOne work with a query and bypass the document, so by default no validators run on them. Pass { runValidators: true } to run them. Be aware that update validators only check the fields being updated, only run on some operators, and have this pointing at the query, not the document, so validators that compare two fields can fail or misbehave.
- After: Update methods like findByIdAndUpdate and updateOne work on a query, not on a document, so validators don't run by default. Pass { runValidators: true } to turn them on. Be aware that this is not the document in these validators, so ones that compare two fields can misbehave.

**How would you validate that password and passwordConfirm match?**

- Before: Put a custom validator on passwordConfirm that compares the value with this.password: validate: { validator: function (el) { return el === this.password; }, message: 'Passwords do not match' }. It only works on save() and create(), because this is the document there. For the same reason, change passwords by loading the user and calling save(), not with findOneAndUpdate, which would skip the check and the pre-save hashing.
- After: Put a custom validator on passwordConfirm that compares it with this.password: validate: { validator: function (el) { return el === this.password; }, message: 'Passwords do not match' }. It only works on save() and create(), so change passwords by loading the user and calling save().

**Is unique a validator in Mongoose?**

- Before: No. unique: true is a shortcut that asks MongoDB to build a unique index. Mongoose does not check it itself, and a duplicate gets rejected by MongoDB with an E11000 duplicate key error, which is not a ValidationError. Because the index is built asynchronously, there can be a short window at startup before it exists, and existing duplicate data would stop the index from being created.
- After: No. unique: true is a shortcut that asks MongoDB to build a unique index. A duplicate is rejected by MongoDB with an E11000 duplicate key error, which is not a ValidationError. Existing duplicate data would stop the index from being created.

**What errors do you commonly get from Mongoose and MongoDB, and what do they mean?**

- Before: A CastError means a value couldn't be converted to the schema type, typically a malformed ObjectId in findById('abc'). A ValidationError means one or more schema validators failed, and its errors object lists each field. Error code 11000 is a duplicate key violation on a unique index, with the field in keyValue. In an API, map these to 400 or 409 responses rather than leaking them as 500s.
- After: A CastError means a value couldn't be converted to the schema type, like a malformed ObjectId in findById('abc'). A ValidationError means a schema validator failed. Error code 11000 is a duplicate key on a unique index. In an API, return 400 or 409 instead of a 500.

**What does select: false do, and how do you read the field when you need it?**

- Before: select: false on a schema field excludes it from query results by default, which is how you keep password hashes out of find results. When you need it, add it back explicitly: User.findOne({ email }).select('+password'). It only affects queries. A document you just created with create() still has the field in memory, so set user.password = undefined before sending it in a response.
- After: select: false excludes a field from query results by default, which keeps password hashes out of find results. When you need it, add it back: User.findOne({ email }).select('+password'). A document you just created still has it in memory, so remove it before sending a response.

**What is a setter in Mongoose, and how would you round a value with one?**

- Before: A setter is a function on a schema field that transforms the value every time it is set, before it is validated and stored. To round a rating to one decimal: ratingsAverage: { type: Number, set: val => Math.round(val * 10) / 10 }. Multiply, round, then divide. Built-in setters include lowercase, uppercase and trim for strings. A getter transforms the value when read and does not change what is stored.
- After: A setter is a function on a schema field that transforms the value when it is set, before it is stored. To round a rating to one decimal: ratingsAverage: { type: Number, set: val => Math.round(val * 10) / 10 }. Built-in setters include lowercase, uppercase and trim.

**How do you make a field required with a custom message, and enforce allowed values?**

- Before: Pass an array or object with the message: name: { type: String, required: [true, 'A tour must have a name'] }. For allowed values, use enum with a message object: difficulty: { type: String, enum: { values: ['easy', 'medium', 'difficult'], message: 'Difficulty is either easy, medium or difficult' } }. The message appears in the ValidationError, so you can return it to the client.
- After: Pass an array with the message: name: { type: String, required: [true, 'A tour must have a name'] }. For allowed values, use enum with a message: difficulty: { type: String, enum: { values: ['easy', 'medium', 'difficult'], message: 'Difficulty is either easy, medium or difficult' } }.

**What does { validateBeforeSave: false } do, and when is it appropriate?**

- Before: It tells save() to skip schema validation. You use it when you intentionally write a partial document, for instance after setting a password reset token on a user who hasn't supplied the other required fields in this request. Use it sparingly and only for internal writes you control, never for data that came straight from a client, because it removes the safety net.
- After: It tells save() to skip schema validation. You use it for internal writes of a partial document, like setting a password reset token on a user without the other required fields. Never use it for data that came straight from a client.

## Mongoose CRUD and Queries (05-mongoose-crud-and-queries.md)

**How do you create documents with Mongoose, and what happens during create?**

- Before: Model.create(data) builds a document, validates it against the schema, applies defaults, saves it and resolves with the saved document. It also accepts an array to create several. The alternative is const doc = new Model(data); await doc.save(), which lets you change the document before saving. Both run validation and document middleware, unlike insertMany, which validates but skips save middleware.
- After: Model.create(data) builds a document, validates it against the schema, applies defaults, saves it and resolves with the saved document. It also accepts an array to create several. The alternative is const doc = new Model(data); await doc.save(), which lets you change the document before saving.

**What happens if you forget await on a Mongoose query?**

- Before: You get a Query object instead of data, so properties like tour.name are undefined, and a response may be sent with the wrong value. Worse, the query might never run, because a Mongoose query only executes when it is awaited, passed a callback or has .then() or .exec() called. Also, errors then show up as unhandled rejections instead of reaching your try/catch.
- After: You get a Query object instead of data, so properties like tour.name are undefined. Worse, the query might never run, because a Mongoose query only executes when it is awaited or you call .then() or .exec(). Errors also won't reach your try/catch.

**Is a Mongoose query a promise?**

- Before: Not exactly. A Query is a thenable: it has a then method, so await works on it, but it is not a real Promise, and it doesn't run until it is awaited or you call exec(). Because it is lazy, you can build it step by step: let q = Tour.find(); q = q.sort('price').limit(10); then await q. Calling exec() returns a real promise and gives better stack traces.
- After: Not exactly. A Query is a thenable: it has a then method, so await works on it, but it is not a real Promise, and it doesn't run until it is awaited or you call exec(). Because it is lazy, you can build it step by step: let q = Tour.find(); q = q.sort('price').limit(10); then await q.

**How do you update a document with findByIdAndUpdate, and what does the returnDocument option do?**

- Before: findByIdAndUpdate(id, update, options) finds the document, applies the update and by default returns the document as it was before the change. To get the updated document, pass { returnDocument: 'after' }. The older { new: true } still works. Add runValidators: true so the schema rules apply to the update. It resolves with null if the id doesn't exist.
- After: findByIdAndUpdate(id, update, options) finds the document, applies the update and by default returns the document as it was before the change. To get the updated one, pass { returnDocument: 'after' } (the older { new: true } also works). Add runValidators: true so the schema rules apply. It resolves with null if the id doesn't exist.

**What is the difference between updating with save() and with findByIdAndUpdate()?**

- Before: With save(), you load the document, change it and call save, so validators, defaults and pre and post save middleware all run. With findByIdAndUpdate, one operation goes to the database, which is faster and avoids a read, but document middleware doesn't run, validators run only with runValidators, and this is not a document. Use save() when your logic relies on middleware, such as hashing a password.
- After: With save(), you load the document, change it and save it, so validators, defaults and save middleware all run. findByIdAndUpdate is one database operation and faster, but document middleware doesn't run. Use save() when your logic relies on middleware, such as hashing a password.

**How do you delete a document in Mongoose?**

- Before: findByIdAndDelete(id) removes the document and returns it, or null if it didn't exist. deleteOne and deleteMany remove by filter and return a result with the deleted count. doc.deleteOne() removes a loaded document and runs document middleware. For a missing document, return a 404. If users need to recover data, a soft delete, which marks the record inactive instead, is often safer than a hard delete.
- After: findByIdAndDelete(id) removes the document and returns it, or null if it didn't exist. deleteOne and deleteMany remove by filter. For a missing document, return a 404. A soft delete, which marks the record inactive, is often safer if users may need it back.

**How do you handle an invalid ObjectId passed to findById?**

- Before: Mongoose throws a CastError, because a string like 'abc' can't be cast to an ObjectId. Without handling, it turns into a 500. Either catch it in your error handler and send a 400 with a message like Invalid id, or check first with mongoose.isValidObjectId(id). A valid-looking id that doesn't exist is different: findById returns null, which should give a 404.
- After: Mongoose throws a CastError, because a string like 'abc' can't be cast to an ObjectId. Catch it in your error handler and send a 400, or check first with mongoose.isValidObjectId(id). A valid id that doesn't exist is different: findById returns null, so send a 404.

**How does insertMany differ from create with an array?**

- Before: insertMany sends a single bulk insert to MongoDB, so it is much faster for large batches. It does validate documents against the schema, but it doesn't run pre or post save document middleware, so things like slug generation or password hashing won't happen. Model.create([...]) saves each document through save(), so middleware runs, at the cost of many round trips.
- After: insertMany sends one bulk insert, so it is much faster for large batches, but it skips pre and post save middleware, so things like password hashing won't run. Model.create([...]) saves each document through save(), so middleware runs, at the cost of more round trips.

**How do you count documents or check if one exists in Mongoose?**

- Before: Model.countDocuments(filter) returns how many documents match, and estimatedDocumentCount() gives a fast approximate total for the whole collection from metadata. To check existence without loading the document, use Model.exists(filter), which resolves with an object containing the _id or null. Avoid fetching a full list and checking its length just to count.
- After: Model.countDocuments(filter) returns how many documents match. To check existence without loading the document, use Model.exists(filter), which resolves with an object containing the _id, or null. Avoid fetching a full list and checking its length just to count.

## Mongoose Virtuals, Instance Methods and Statics (06-mongoose-virtuals-and-methods.md)

**What is a virtual property in Mongoose, and why use one?**

- Before: A virtual is a property defined on the schema that is computed on the fly and never stored in MongoDB. Use it for values derived from stored fields, such as durationWeeks from duration, or fullName from firstName and lastName. It avoids duplicating data that could go out of sync. Define it with schema.virtual('durationWeeks').get(function () { return this.duration / 7; }), using a regular function so this is the document.
- After: A virtual is a property computed on the fly and never stored in MongoDB. Use it for values derived from stored fields, like fullName from firstName and lastName. Define it with schema.virtual('durationWeeks').get(function () { return this.duration / 7; }), using a regular function.

**Why doesn't a virtual show up in JSON output, and how do you fix it?**

- Before: By default, virtuals are not included when a document is converted with toJSON or toObject, which happens when you send it with res.json. Enable them in the schema options: new Schema(definition, { toJSON: { virtuals: true }, toObject: { virtuals: true } }). Virtuals also add an id string getter by default, which mirrors _id.
- After: By default, virtuals are not included when a document is converted with toJSON or toObject, which happens when you send it with res.json. Enable them in the schema options: new Schema(definition, { toJSON: { virtuals: true }, toObject: { virtuals: true } }).

**Can you query or filter by a virtual property?**

- Before: No. A virtual only exists in Mongoose, not in the database, so MongoDB can't filter, sort or index on it. Tour.find({ durationWeeks: 2 }) matches nothing. If you need to query a derived value, store it as a real field and keep it up to date, or filter on the underlying fields: duration between 7 and 14 in this case. In aggregation, compute it with $addFields or $project.
- After: No. A virtual only exists in Mongoose, not in the database, so MongoDB can't filter, sort or index on it. Tour.find({ durationWeeks: 2 }) matches nothing. Filter on the underlying fields instead, or store the value as a real field.

**What is the difference between an instance method and a static method in Mongoose?**

- Before: An instance method is added to schema.methods and is called on a document, like user.correctPassword(...), so this is that document. A static is added to schema.statics and is called on the model, like Review.calcAverageRatings(tourId), so this is the model. Use an instance method for logic about one document, and a static for logic across a collection, such as aggregations or custom finders.
- After: An instance method is added to schema.methods and called on a document, like user.correctPassword(...). A static is added to schema.statics and called on the model, like Review.calcAverageRatings(tourId). Use instance methods for one document and statics for logic across a collection.

**How would you implement a method that checks a password against its hash?**

- Before: Add an instance method that wraps bcrypt: userSchema.methods.correctPassword = async function (candidate, userPassword) { return await bcrypt.compare(candidate, userPassword); }. Call it as await user.correctPassword(req.body.password, user.password). The hash is passed in because the password field has select: false, so this.password is undefined unless the query used select('+password').
- After: Add an instance method that wraps bcrypt: userSchema.methods.correctPassword = async function (candidate, userPassword) { return await bcrypt.compare(candidate, userPassword); }. The hash is passed in because the password field has select: false.

**Can you give an example of using a static method to keep a computed value up to date?**

- Before: A common one is a rating average. Review.statics.calcAverageRatings = async function (tourId) { const stats = await this.aggregate([{ $match: { tour: tourId } }, { $group: { _id: '$tour', n: { $sum: 1 }, avg: { $avg: '$rating' } } }]); ... } then update the parent with the result. It is static because aggregate runs on the model, not on one document. A post save hook calls it after each review is saved.
- After: A common one is a rating average. A static like Review.statics.calcAverageRatings = async function (tourId) { ... } runs this.aggregate to group reviews by tour and average the rating, then updates the tour. A post save hook calls it after each review is saved.

**Why can't you use an arrow function for virtuals, methods and middleware?**

- Before: Arrow functions don't have their own this; they inherit it from the surrounding scope. Mongoose sets this to the document, query or model when it calls your function, so an arrow function would get the wrong this and fail. Use a regular function for virtual getters, methods, statics, validators that use this and middleware. Arrow functions are fine for setters that only use their argument.
- After: Arrow functions don't have their own this; they inherit it from the surrounding scope. Mongoose sets this to the document, query or model when it calls your function, so an arrow function would get the wrong this. Use a regular function for virtuals, methods, statics and middleware.

**What is the difference between a virtual and a regular field with a getter?**

- Before: A virtual isn't stored at all and is computed from other fields. A regular field with a get function is stored, and the getter transforms the stored value when it is read, for instance formatting it. A getter on a stored field runs on reads only and doesn't change the database value. Reach for a virtual when the value is derived, and a getter when the stored value just needs formatting.
- After: A virtual isn't stored at all and is computed from other fields. A regular field with a get function is stored, and the getter only transforms the value when it is read, for instance to format it. Use a virtual when the value is derived, and a getter when the stored value just needs formatting.

**How do you add a custom query helper or shortcut to a model?**

- Before: For repeatable queries, add a static, like tourSchema.statics.findCheap = function () { return this.find({ price: { $lt: 100 } }); }, and call Tour.findCheap(). For chainable helpers, use schema.query.byName = function (name) { return this.where({ name }); } and call Tour.find().byName('x'). Both keep common filters in one place instead of repeating them in controllers.
- After: The simplest way is a static, like tourSchema.statics.findCheap = function () { return this.find({ price: { $lt: 100 } }); }, called as Tour.findCheap(). Either way, common filters live in one place instead of being repeated in controllers.

## Mongoose Middleware (07-mongoose-middleware.md)

**What is middleware in Mongoose, and what are the four types?**

- Before: Mongoose middleware, also called hooks, are functions that run before (pre) or after (post) an operation. There are four types: document middleware for save and similar document operations, query middleware for find, update and delete queries, aggregate middleware for aggregate(), and model middleware for static operations like insertMany. They keep rules like hashing a password or hiding deleted records in the schema instead of every controller.
- After: Middleware, also called hooks, are functions that run before (pre) or after (post) an operation. The four types are document, query, aggregate and model middleware. They keep rules like hashing a password or hiding deleted records in the schema.

**What is document middleware, and what does this refer to in it?**

- Before: Document middleware runs around document operations, mainly save (and validate). In schema.pre('save', function () { ... }), this is the document being saved, so you can read or change its fields before it is written. A typical use is making a slug from the name: this.slug = slugify(this.name). In a post save hook, the first argument is the saved document.
- After: Document middleware runs around document operations, mainly save. In schema.pre('save', function () { ... }), this is the document being saved, so you can change its fields before it is written, like this.slug = slugify(this.name).

**Which operations trigger save middleware and which don't?**

- Before: Pre and post save hooks run on doc.save() and Model.create(). They do not run on insertMany, updateOne, updateMany, findByIdAndUpdate or findOneAndUpdate, because those work at the query level without a document. insertMany has its own model middleware. If a rule has to hold on every write, such as password hashing, either only change those fields through save() or add query middleware for the update methods too.
- After: Pre and post save hooks run on doc.save() and Model.create(). They do not run on insertMany, updateOne, updateMany, findByIdAndUpdate or findOneAndUpdate, because those work on queries, not on a document. If a rule such as password hashing must always hold, change those fields only through save().

**How do you hash a password in a pre-save hook?**

- Before: In the user schema, userSchema.pre('save', async function () { if (!this.isModified('password')) return; this.password = await bcrypt.hash(this.password, 12); this.passwordConfirm = undefined; }). The isModified check stops it re-hashing an already hashed password when the user saves something else, such as their name. Setting passwordConfirm to undefined stops it from being stored, since it only exists for the validator.
- After: userSchema.pre('save', async function () { if (!this.isModified('password')) return; this.password = await bcrypt.hash(this.password, 12); this.passwordConfirm = undefined; }). The isModified check stops it re-hashing when the user saves something else. Clearing passwordConfirm keeps it from being stored.

**What is query middleware, and what does this refer to?**

- Before: Query middleware runs before or after query operations like find, findOne, findOneAndUpdate and deleteOne. In a pre hook, this is the Query object, not a document, so you can add conditions or populate: tourSchema.pre('find', function () { this.find({ secret: { $ne: true } }); }). Because it changes the query before it is sent, it is a good place for rules that must apply to every read, such as hiding drafts.
- After: Query middleware runs before or after queries like find, findOne and deleteOne. In a pre hook, this is the Query object, not a document, so you can add conditions: tourSchema.pre('find', function () { this.find({ secret: { $ne: true } }); }). It is a good place for rules that apply to every read.

**Why do people register query middleware with the regex /^find/?**

- Before: There is no hook for the group of find methods, and different methods trigger different hooks: find() triggers find, while findOne() and findById() trigger findOne, and findByIdAndUpdate triggers findOneAndUpdate. The regex /^find/ matches all hook names starting with find, so one function covers them. This pattern is used for soft deletes and secret records so a lookup by id can't bypass the filter.
- After: Different methods trigger different hooks: find() triggers find, while findOne() and findById() trigger findOne. The regex /^find/ matches every hook name starting with find, so one function covers them all. That way a lookup by id can't bypass a filter such as hiding deleted records.

**How would you implement a soft delete in Mongoose?**

- Before: Add an active field to the schema with default: true and select: false. Instead of deleting, set it to false: User.findByIdAndUpdate(id, { active: false }). Then use pre(/^find/, function () { this.find({ active: { $ne: false } }); }) so inactive records disappear from reads. Use $ne: false and not active: true, because older documents without the field would otherwise be hidden. The data stays recoverable.
- After: Add an active field with default: true and select: false. Instead of deleting, set it to false: User.findByIdAndUpdate(id, { active: false }). Then pre(/^find/, function () { this.find({ active: { $ne: false } }); }) hides inactive records from reads, and the data stays recoverable.

**How do you hide certain documents, such as secret or draft records, from all queries and aggregations?**

- Before: For finds, add query middleware that adds a filter: pre(/^find/, function () { this.find({ secretTour: { $ne: true } }); }). Aggregations don't go through find hooks, so add aggregation middleware that puts a match stage at the start of the pipeline: pre('aggregate', function () { this.pipeline().unshift({ $match: { secretTour: { $ne: true } } }); }). Both are needed for full coverage.
- After: For finds, use query middleware: pre(/^find/, function () { this.find({ secretTour: { $ne: true } }); }). Aggregations skip find hooks, so also add aggregate middleware: pre('aggregate', function () { this.pipeline().unshift({ $match: { secretTour: { $ne: true } } }); }).

**What is aggregation middleware, and what are the pitfalls?**

- Before: Aggregation middleware runs before or after aggregate(), and this is the Aggregate object. this.pipeline() returns the array of stages, so you can add one at the start with unshift or at the end with push. The pitfall is stage order: $geoNear must be the first stage, so a hook that unshifts a $match breaks any pipeline that uses $geoNear. Handle that by checking the first stage before inserting.
- After: Aggregation middleware runs before or after aggregate(), and this.pipeline() returns the array of stages, so you can add one at the start with unshift. The pitfall is stage order: $geoNear must be the first stage, so a hook that unshifts a $match breaks any pipeline that uses $geoNear.

**How do you measure how long a query takes with middleware?**

- Before: In a pre hook, store the start time on the query: this.start = Date.now(). In a post hook, which runs after the query resolves, compute Date.now() - this.start and log it. This works because both hooks receive the same query object as this. It is a simple way to log slow queries; for real monitoring you'd use explain or a profiler.
- After: In a pre hook, store the start time on the query: this.start = Date.now(). In a post hook, compute Date.now() - this.start and log it. This works because both hooks share the same query object as this.

**How do you access the document being updated or deleted in query middleware?**

- Before: In query middleware, this is the query and not the document, so you can't read the document directly. Run the query in a pre hook and store the result on the query: this.doc = await this.model.findOne(this.getQuery()), then read this.doc in the post hook. A typical use is recalculating a parent's average after a review is changed or deleted. Note this costs an extra read per operation.
- After: In query middleware, this is the query, not the document. Run the query in a pre hook and store the result on it: this.doc = await this.model.findOne(this.getQuery()), then read this.doc in the post hook. A typical use is recalculating a parent's average after a review is changed or deleted.

**How do you use this.constructor inside a post save hook?**

- Before: In a document hook, this is the document and this.constructor is its model. So in reviewSchema.post('save', function () { this.constructor.calcAverageRatings(this.tour); }) you can call a static method defined on the model. The hook is defined before the model exists, so this.constructor is a handy way to reach the model without referring to a variable declared later in the file.
- After: In a document hook, this is the document and this.constructor is its model. So in reviewSchema.post('save', function () { this.constructor.calcAverageRatings(this.tour); }) you can call a static method on the model, even though the hook is defined before the model exists.

**How does validateBeforeSave interact with pre-save middleware?**

- Before: Validation is itself built in as a pre save step that runs before your own pre save hooks. Passing { validateBeforeSave: false } to save() skips that step, which is useful for saving a partial document, such as setting a reset token on a user without the other required fields. It does not skip your own hooks, so password hashing still runs, which is why the isModified check matters.
- After: Validation runs as a built-in pre save step before your own hooks. Passing { validateBeforeSave: false } to save() skips validation, but not your own hooks, so password hashing still runs. That is why the isModified check matters.

## Aggregation Pipeline (08-aggregation-pipeline.md)

**What is the aggregation pipeline, and when would you use it instead of find?**

- Before: The aggregation pipeline passes documents through an ordered list of stages, and each stage transforms the output of the one before. Use it when you need to compute results, such as counts, averages, grouped totals or reshaped documents, which find can't express. find returns stored documents with simple filtering, while aggregate can group, join, unwind arrays and compute new fields. In Mongoose, call Model.aggregate([stage1, stage2]).
- After: The aggregation pipeline passes documents through an ordered list of stages, and each stage transforms the output of the one before. Use it when you need to compute results, such as counts, averages or grouped totals, which find can't do. In Mongoose, call Model.aggregate([stage1, stage2]).

**What does the $match stage do, and where should it go?**

- Before: $match filters documents using the same query syntax as find. Put it as early as possible: it reduces the number of documents the later stages have to process, and a $match at the very start of a pipeline can use an index. For example, { $match: { ratingsAverage: { $gte: 4.5 } } } before a $group means you only group the matching documents.
- After: $match filters documents using the same query syntax as find. Put it as early as possible: it reduces the number of documents the later stages have to process, and a $match at the start of a pipeline can use an index.

**How does the $group stage work?**

- Before: $group collects documents into groups by the _id expression and computes accumulators for each group. { $group: { _id: '$difficulty', num: { $sum: 1 }, avgPrice: { $avg: '$price' }, maxPrice: { $max: '$price' } } } returns one document per difficulty. The output contains only _id and the fields you define, so later stages must use those names, not the original field names.
- After: $group collects documents into groups by the _id expression and computes accumulators for each group: { $group: { _id: '$difficulty', num: { $sum: 1 }, avgPrice: { $avg: '$price' } } } returns one document per difficulty. Later stages must use the new field names.

**What does the $unwind stage do, and when do you need it?**

- Before: $unwind deconstructs an array field and outputs one document per element, with the field holding that single element and the other fields copied. If a document has startDates with three dates, it becomes three documents. You need it to group or filter by array elements: to count tours per month, first unwind startDates so each date is its own document, then group by month.
- After: $unwind takes an array field and outputs one document per element. A document with three startDates becomes three documents. You need it to group or filter by array elements, such as counting tours per month.

**How do you group by month using a date field?**

- Before: Use a date operator in the group key, like $month: '$startDates', which returns the month number 1 to 12. For example: [{ $unwind: '$startDates' }, { $group: { _id: { $month: '$startDates' }, count: { $sum: 1 }, names: { $push: '$name' } } }]. Add a $match first on the date range if you only want one year. There are matching operators such as $year, $dayOfMonth and $dayOfWeek.
- After: Use a date operator in the group key, like $month: '$startDates', which returns the month number 1 to 12. For example: [{ $unwind: '$startDates' }, { $group: { _id: { $month: '$startDates' }, count: { $sum: 1 }, names: { $push: '$name' } } }]. There are matching operators such as $year and $dayOfWeek.

**What do $addFields and $project do, and how are they different?**

- Before: $project chooses the fields in the output: 1 includes a field, 0 excludes it, and you can create computed fields. { $project: { _id: 0 } } hides the id. $addFields adds or overwrites fields and keeps all the others. A common use after $group is $addFields: { month: '$_id' } to give the group key a meaningful name, followed by $project: { _id: 0 } to remove the original.
- After: $project chooses the fields in the output: 1 includes a field, 0 excludes it, and you can create computed fields. $addFields adds or overwrites fields and keeps all the others. A common use after $group is $addFields: { month: '$_id' } followed by $project: { _id: 0 }.

**How do you sort and limit aggregation results?**

- Before: Add $sort and $limit stages: { $sort: { numTours: -1 } }, { $limit: 12 }. Use 1 for ascending and -1 for descending. Sort on the field names that exist at that point in the pipeline: after a $group, that means the new fields such as avgPrice, not the original price. A $sort followed by $limit is optimized by MongoDB so it only keeps the top results in memory.
- After: Add $sort and $limit stages: { $sort: { numTours: -1 } }, { $limit: 12 }. Use 1 for ascending and -1 for descending. Sort on the field names that exist at that point in the pipeline: after a $group, that means new fields such as avgPrice, not the original price.

**What does $lookup do?**

- Before: $lookup performs a left outer join with another collection in the same database. You give it from (the other collection), localField, foreignField and as (the output array): { $lookup: { from: 'users', localField: 'guideId', foreignField: '_id', as: 'guide' } }. Each document gets an array of matches, which you can flatten with $unwind. It is the aggregation equivalent of populate, and it runs in the database in one query.
- After: $lookup performs a left outer join with another collection in the same database. You give it from, localField, foreignField and as: { $lookup: { from: 'users', localField: 'guideId', foreignField: '_id', as: 'guide' } }. Each document gets an array of matches, which you can flatten with $unwind. It is the aggregation equivalent of populate.

**What is the difference between populate and $lookup?**

- Before: populate is a Mongoose feature that runs a second query by id and stitches the documents into the result in your application. $lookup is a MongoDB pipeline stage that joins inside the database in a single query. Use populate for simple reference expansion in normal Mongoose code, and $lookup when you need to join and then filter, group or sort on the joined data in the same pipeline.
- After: populate is a Mongoose feature that runs a second query by id and stitches the documents together in your app. $lookup is a pipeline stage that joins inside the database in one query. Use populate for simple cases, and $lookup when you need to filter, group or sort on the joined data.

**How would you find the average price and rating per difficulty, only for well-rated tours?**

- Before: Chain stages: Tour.aggregate([{ $match: { ratingsAverage: { $gte: 4.5 } } }, { $group: { _id: '$difficulty', num: { $sum: 1 }, avgPrice: { $avg: '$price' }, avgRating: { $avg: '$ratingsAverage' } } }, { $sort: { avgPrice: 1 } }]). The match narrows the input, the group computes one document per difficulty, and the sort uses the new avgPrice field. This is the typical shape of a reporting pipeline.
- After: Chain stages: Tour.aggregate([{ $match: { ratingsAverage: { $gte: 4.5 } } }, { $group: { _id: '$difficulty', avgPrice: { $avg: '$price' }, avgRating: { $avg: '$ratingsAverage' } } }, { $sort: { avgPrice: 1 } }]). Match narrows the input, group computes per difficulty, and sort uses the new field.

**Do Mongoose schema features like casting and virtuals apply inside aggregate?**

- Before: No. Aggregation pipelines are sent to MongoDB as written. Mongoose doesn't cast values for you, so matching an ObjectId field with a string id fails to match: use new mongoose.Types.ObjectId(id). Virtuals and getters don't apply, and the results are plain objects, not documents. Only aggregation middleware, not query middleware, runs for aggregate calls.
- After: No. Aggregation pipelines are sent to MongoDB as written. Mongoose doesn't cast values for you, so matching an ObjectId field with a string id fails: use new mongoose.Types.ObjectId(id). Virtuals don't apply, and the results are plain objects, not documents.

**How can you check how a pipeline or query is executed?**

- Before: Use explain: db.collection.find(filter).explain('executionStats') or aggregate with the explain option. It shows the winning plan and stats such as documents examined and returned. IXSCAN means an index was used, while COLLSCAN means a full collection scan. When documents examined is far larger than documents returned, the query probably needs a better index.
- After: Use explain: db.collection.find(filter).explain('executionStats'). It shows the plan and stats such as documents examined and returned. IXSCAN means an index was used, while COLLSCAN means a full collection scan.

## Data Modeling in MongoDB (09-data-modeling-in-mongodb.md)

**What is the difference between embedding and referencing in MongoDB?**

- Before: Embedding stores related data inside the parent document, like a list of locations inside a tour; this is denormalized. Referencing stores the related data in its own collection and keeps its _id in the other document, like a guide's id inside a tour; this is normalized. Embedding gives faster reads with one query. Referencing avoids duplication and lets the related data be queried and updated on its own.
- After: Embedding stores related data inside the parent document, like locations inside a tour. Referencing stores it in its own collection and keeps its _id in the other document, like a guide's id in a tour. Embedding gives faster reads, and referencing avoids duplication.

**What are the pros and cons of embedding?**

- Before: The pros are fewer queries and better read performance, because all the related data comes back in one read, and atomic updates within a single document. The cons are that you can't easily query the embedded data on its own, the same data may be duplicated across many documents, documents grow and can approach the 16 MB limit, and updating duplicated data means changing many documents.
- After: The pros are fewer queries and faster reads, because all the related data comes back in one read, and atomic updates within a single document. The cons are that you can't easily query the embedded data on its own, the same data may be duplicated across many documents, and documents can grow toward the 16 MB limit.

**What are the pros and cons of referencing?**

- Before: The pros are no duplication, a single source of truth, smaller documents, and related data that can be queried and updated independently. The cons are that fetching related data takes extra queries, either with populate or $lookup, which is slower than reading one document, and there is no built-in referential integrity, so a reference can point to a document that no longer exists.
- After: The pros are no duplication, a single source of truth, smaller documents, and related data that can be queried and updated independently. The cons are that fetching related data takes extra queries (populate or $lookup), which is slower than one read, and nothing guarantees a reference still points to an existing document.

**How do you decide between embedding and referencing?**

- Before: Look at the relationship type, how the data is accessed and how often it changes. Embed when the relationship is one-to-few, the data is read together and rarely changes, and the child makes no sense on its own. Reference when the relationship is one-to-many with large counts or many-to-many, the data is queried or updated independently, or it changes often. A high read-to-write ratio favors embedding.
- After: Embed when the relationship is one-to-few, the data is read together and rarely changes. Reference when there are many children, the relationship is many-to-many, or the data is queried or updated on its own or changes often.

**What are the three kinds of one-to-many in MongoDB?**

- Before: One-to-few means a handful of related items, like a few locations per tour; embed them. One-to-many means hundreds or thousands, like reviews on a tour; usually reference them. One-to-squillions means millions or unbounded, like log entries or events; always reference, with the child pointing to the parent. The size matters because it decides whether embedding is safe against the 16 MB limit.
- After: One-to-few means a handful of items, like a few locations per tour: embed them. One-to-many means hundreds or thousands, like reviews on a tour: usually reference them. One-to-squillions means millions or unbounded, like log entries: reference, with the child pointing to the parent.

**What is parent referencing, and when is it the right choice?**

- Before: In parent referencing, each child stores the id of its parent, like each review holding the tour and user it belongs to. The parent doesn't keep an array of children, so it can't grow without bound. Children can be queried alone, and you find a parent's children with a query on the child field. It is the best fit for one-to-many with large or unbounded counts.
- After: In parent referencing, each child stores the id of its parent, like each review holding the tour it belongs to. The parent keeps no array, so it can't grow without bound. It is the best fit for one-to-many with large or unbounded counts.

**What is child referencing, and what is its main drawback?**

- Before: In child referencing, the parent stores an array of the children's ids, like a tour holding a guides array of user ids. It works well when the number of children is small and bounded. The drawback is the parent array can grow without limit, and keeping it in sync as children are added or removed is extra work. For large sets, switch to parent referencing.
- After: In child referencing, the parent stores an array of the children's ids, like a tour holding a guides array. It works when the number of children is small and bounded. The drawback is that the array can grow without limit, so for large sets use parent referencing.

**What is two-way referencing, and when do you use it?**

- Before: Two-way referencing stores ids on both sides: a tour holds its guides' ids and each guide holds the tour ids. It suits many-to-many relationships where you often start from either side, such as students and courses. The cost is keeping both sides consistent on every change, since there is no foreign key to do it for you. If you mostly query from one side, one-way referencing is simpler.
- After: Two-way referencing stores ids on both sides: a tour holds its guides' ids and each guide holds the tour ids. It suits many-to-many relationships where you often start from either side. The cost is keeping both sides consistent on every change. If you mostly query from one side, one-way referencing is simpler.

**Why embed locations inside a tour document?**

- Before: Each tour has a small, bounded number of locations, they are only meaningful as part of that tour, and they are almost always read together with it. Embedding means one query returns the tour with its locations, with no join. It also means they are rarely queried or updated independently, which is the situation where the downsides of embedding hardly apply.
- After: Each tour has a small, bounded number of locations, they only make sense as part of that tour, and they are almost always read together with it. Embedding means one query returns the tour with its locations, with no join.

**Why should arrays that can grow without limit not be embedded?**

- Before: An unbounded array increases document size on every insert until it hits the 16 MB limit, and large documents are slow to read, move in memory and rewrite. Even before the limit, loading the whole array when you need one item is wasteful. Reference those items from their own collection, with each pointing at its parent, and page through them with queries.
- After: An unbounded array makes the document bigger on every insert until it hits the 16 MB limit, and large documents are slow to read and rewrite. Reference those items from their own collection, with each pointing at its parent.

**When should you embed data that changes often?**

- Before: Usually not. If embedded data is updated frequently, each update rewrites a large parent document, and duplicated copies become hard to keep consistent. Reference frequently changing data instead, so one small document is updated in one place. Embedding fits data that is read often and changes rarely, such as an address on a profile or a product's specification list.
- After: Usually not. Each update rewrites the large parent document, and duplicated copies are hard to keep consistent. Reference frequently changing data instead. Embedding fits data that is read often and changes rarely, like an address on a profile.

**How do you reference another document in a Mongoose schema?**

- Before: Use type: mongoose.Schema.ObjectId with a ref naming the model: guides: [{ type: mongoose.Schema.ObjectId, ref: 'User' }] for several, or user: { type: mongoose.Schema.ObjectId, ref: 'User' } for one. Mongoose stores only the ObjectIds. The ref lets populate know which collection to read from. It isn't a database constraint, so MongoDB won't stop you saving an id that matches nothing.
- After: Use type: mongoose.Schema.ObjectId with a ref naming the model: guides: [{ type: mongoose.Schema.ObjectId, ref: 'User' }]. Mongoose stores only the ObjectIds, and the ref tells populate which collection to read. It isn't a database constraint, so MongoDB won't stop an id that matches nothing.

**Why is embedding documents with pre-save middleware a poor pattern for referencing related users?**

- Before: A pre-save hook that looks up each id and replaces it with the full user copies the data into the tour. It works for a snapshot, but copies go stale when the user changes their name or role, and the hook only runs on save, not updates. Storing ids and using populate is simpler and keeps one source of truth. Embed copies deliberately only when you want a snapshot, like an order's price at purchase time.
- After: A pre-save hook that looks up each id and replaces it with the full user copies the data into the tour. The copies go stale when the user changes, and the hook only runs on save, not on updates. Storing ids and using populate keeps one source of truth.

## Populate and Computed Fields (10-populate-and-computed-fields.md)

**What does populate do in Mongoose?**

- Before: populate replaces ObjectId references with the actual documents from the referenced collection. If a tour stores guide ids, Tour.findById(id).populate('guides') returns the full guide documents instead. Mongoose does it with a second query by id and stitches the results together in your app, so it is not a database join. It only works on fields that have a ref in the schema.
- After: populate replaces ObjectId references with the actual documents from the referenced collection. If a tour stores guide ids, Tour.findById(id).populate('guides') returns the full guide documents. Mongoose does it with a second query, so it is not a database join. It only works on fields that have a ref in the schema.

**How do you control which fields populate returns?**

- Before: Pass an options object with path and select: .populate({ path: 'guides', select: 'name role photo' }), or exclude with '-__v -passwordChangedAt'. It keeps sensitive or noisy fields from the referenced documents out of the response. Other options include match to filter the populated documents, options for sort and limit, and populate for nesting a second level.
- After: Pass an options object with path and select: .populate({ path: 'guides', select: 'name role photo' }), or exclude with '-__v'. This keeps sensitive or noisy fields out of the response. You can also use match to filter the populated documents.

**How can you populate a field automatically on every find?**

- Before: Add query middleware: tourSchema.pre(/^find/, function () { this.populate({ path: 'guides', select: '-__v' }); }). Every find, findOne and findById now populates guides without the controller asking. It is convenient, but every read pays for the second query even when the caller doesn't need the data, so many teams populate explicitly in the routes that need it.
- After: Add query middleware: tourSchema.pre(/^find/, function () { this.populate({ path: 'guides', select: '-__v' }); }). Every find now populates guides without the controller asking. The cost is that every read pays for the extra query, even when it isn't needed.

**What is virtual populate, and why use it?**

- Before: Virtual populate lets you populate documents that reference the current one, without storing an array of their ids in the parent. A tour's reviews live in the Review collection with a tour field, and the tour defines: tourSchema.virtual('reviews', { ref: 'Review', foreignField: 'tour', localField: '_id' }). Then Tour.findById(id).populate('reviews') works. It gives parent referencing the convenience of child referencing without an array that can grow.
- After: Virtual populate lets you populate documents that reference the current one, without storing an array of their ids. The tour defines tourSchema.virtual('reviews', { ref: 'Review', foreignField: 'tour', localField: '_id' }), and then Tour.findById(id).populate('reviews') works. It avoids an array that can grow.

**What is the problem with populating in both directions, and how do you avoid it?**

- Before: If a review populates its tour and a tour populates its reviews, you can end up with a chain of populates and wasted queries, or very large responses. Avoid it by populating only the direction you need: for example, populate reviews on a tour, and when populating a review leave out the tour or select only its name. Auto-populate hooks on both models are what cause the loop most often.
- After: If a review populates its tour and a tour populates its reviews, you can end up with a loop of populates, wasted queries and very large responses. Avoid it by populating only the direction you need. Auto-populate hooks on both models are the most common cause.

**What are the performance costs of populate?**

- Before: Each populate adds at least one extra query, and populating many documents with many referenced fields multiplies the work, so a list endpoint with several populated paths can be slow. Reduce the cost by selecting only the needed fields, limiting how many documents you populate, populating only on detail routes, using lean(), or embedding or caching data that is always read together. For heavy joins, $lookup in an aggregation is an alternative.
- After: Each populate adds at least one extra query, so a list endpoint with several populated paths can be slow. Reduce the cost by selecting only the needed fields, populating only on detail routes, or using lean(). For heavy joins, $lookup in an aggregation is an alternative.

**How would you keep an average rating stored on a parent document up to date?**

- Before: Store ratingsAverage and ratingsQuantity on the parent and recalculate them whenever a review is created, updated or deleted. A static method on Review runs an aggregation grouped by tour with $sum: 1 and $avg: '$rating', and then writes the result to the Tour with findByIdAndUpdate. Hooks call it: post save for new reviews, and pre and post on findOneAnd... for edits and deletes.
- After: Store ratingsAverage and ratingsQuantity on the parent and recalculate them whenever a review is created, updated or deleted. A static method on Review runs an aggregation with $sum: 1 and $avg: '$rating' and writes the result to the Tour. Hooks on review save, update and delete call it.

**What bug appears when the last review of a tour is deleted?**

- Before: The aggregation returns an empty array, so stats[0] is undefined and reading stats[0].nRating throws. Check stats.length first: if there are results, write them; otherwise reset to defaults, such as ratingsQuantity: 0 and ratingsAverage: 4.5 (or whatever the schema default is). Any aggregation that may match nothing needs this guard.
- After: The aggregation returns an empty array, so stats[0] is undefined and reading stats[0].nRating throws. Check stats.length first: if there are results, write them; otherwise reset to defaults, such as ratingsQuantity: 0. Any aggregation that may match nothing needs this guard.

**Why denormalize an average into the parent instead of computing it on each read?**

- Before: Computing it on each read means an aggregation over all reviews every time a tour is listed, which is slow when it is requested often. Storing the average and count on the tour makes reads cheap, and you pay a small cost on each write to update them. It is a read-heavy trade-off, and the risk is the stored value drifting if some write path skips the update hook.
- After: Computing it on each read means an aggregation over all reviews every time a tour is listed, which is slow. Storing the average and count on the tour makes reads cheap, and you pay a small cost on each write to update them. The risk is the stored value drifting if some write skips the update hook.

**How do you prevent a user from posting two reviews for the same tour?**

- Before: Create a compound unique index on both fields: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). A unique index on each field alone would allow only one review per tour in total, and one per user in total. The pair must be unique together. A second review from the same user for the same tour fails with an E11000 duplicate key error, which you can turn into a clear 400 or 409 message.
- After: Create a compound unique index on both fields: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). The pair must be unique together. A second review from the same user for the same tour fails with an E11000 duplicate key error, which you can turn into a clear 400 or 409.

**What is a common way to avoid N+1 queries when listing parents with children?**

- Before: Don't load children in a loop. Use populate on the list query, which batches them into one extra query for all parents, or use a $lookup in an aggregation, or store a needed summary on the parent, such as the count and average. Looping with findById per row sends one query per parent, so 100 parents mean 101 queries.
- After: Don't load children in a loop. Use populate on the list query, which fetches them in one extra query, or use $lookup in an aggregation. Looping with findById per row sends one query per parent, so 100 parents mean 101 queries.

## Indexes and Geospatial Queries (11-indexes-and-geospatial.md)

**How do you create indexes in MongoDB and in Mongoose?**

- Before: In mongosh, db.tours.createIndex({ price: 1 }) creates an ascending index, and -1 is descending. In Mongoose, define it on the schema: tourSchema.index({ price: 1 }), or add index: true on a field. Mongoose calls createIndex when the model starts up. In production, many teams turn off autoIndex and create indexes in a deliberate migration, because building one on a large collection is expensive.
- After: In mongosh, db.tours.createIndex({ price: 1 }) creates an ascending index, and -1 is descending. In Mongoose, define it on the schema: tourSchema.index({ price: 1 }), or add index: true on a field. Mongoose creates the index when the model starts up.

**How do you create a compound or unique index?**

- Before: List several fields in one index: schema.index({ price: 1, ratingsAverage: -1 }) for a compound index, which supports queries that start with price or use both fields. Add { unique: true } to enforce that the combination is unique: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). Field order matters in a compound index, because it is used from the left.
- After: List several fields in one index: schema.index({ price: 1, ratingsAverage: -1 }) for a compound index. Add { unique: true } to enforce that the combination is unique: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). Field order matters, because the index is used from the left.

**How do you check whether a query uses an index?**

- Before: Run explain: db.tours.find({ price: { $lt: 500 } }).explain('executionStats'). In the output, a winning plan with IXSCAN means an index was used, and COLLSCAN means a full scan. Compare totalDocsExamined with nReturned: if MongoDB examines thousands of documents to return a handful, an index is missing or wrong. Check with explain instead of guessing.
- After: Run explain: db.tours.find({ price: { $lt: 500 } }).explain('executionStats'). IXSCAN in the plan means an index was used, and COLLSCAN means a full scan. If totalDocsExamined is far bigger than nReturned, an index is missing or wrong.

**How do you remove an index?**

- Before: In mongosh, use db.collection.dropIndex('name') or dropIndex({ price: 1 }), and getIndexes() lists the names. Compass also has a drop button on the Indexes tab. If you remove an index definition from a Mongoose schema, Mongoose does not drop it from the database for you, so the old index stays until you drop it explicitly.
- After: In mongosh, use db.collection.dropIndex('name') or dropIndex({ price: 1 }), and getIndexes() lists the names. If you remove an index from a Mongoose schema, Mongoose does not drop it from the database for you, so you must drop it yourself.

**What error do you get when a unique index is violated?**

- Before: MongoDB rejects the write with an E11000 duplicate key error, error code 11000, and the error includes keyValue with the duplicated value. Mongoose passes it through as a MongoServerError, not a ValidationError. Catch code 11000 in your error handler and return a 409 or a 400 with a friendly message, such as that the email is already in use.
- After: MongoDB rejects the write with an E11000 duplicate key error, code 11000. Mongoose passes it through as a MongoServerError, not a ValidationError. Catch code 11000 in your error handler and return a 409 or 400 with a friendly message, such as that the email is already in use.

**How does MongoDB store geospatial data?**

- Before: As GeoJSON objects: a type such as Point, plus a coordinates array in [longitude, latitude] order. In Mongoose, a point field looks like startLocation: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: [Number], address: String }. Longitude comes first, the opposite of how most people say coordinates, and it is a very common source of bugs.
- After: As GeoJSON: a type such as Point, plus a coordinates array in [longitude, latitude] order. In Mongoose: startLocation: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: [Number] }. Longitude comes first, which is a common source of bugs.

**Why is the nested type field written as type: { type: String } in a GeoJSON schema?**

- Before: In a Mongoose schema, type is a reserved key that declares a field's type. GeoJSON also needs a real field called type holding the string 'Point'. Writing type: { type: String, enum: ['Point'] } tells Mongoose that the object has a field named type that is a string. Without the nesting, Mongoose would read the object as a type declaration, not a field.
- After: In a Mongoose schema, type is a reserved key that declares a field's type. GeoJSON needs a real field called type holding the string 'Point', so you write type: { type: String, enum: ['Point'] }. Without the nesting, Mongoose would read the object as a type declaration.

**What is a 2dsphere index, and when is it required?**

- Before: A 2dsphere index supports queries on a sphere, like the Earth, using GeoJSON points and shapes. Create it with tourSchema.index({ startLocation: '2dsphere' }). It is required for $near, $nearSphere and the $geoNear aggregation stage. $geoWithin does not strictly require one, but an index speeds it up on large collections.
- After: A 2dsphere index supports queries on a sphere, like the Earth, using GeoJSON points. Create it with tourSchema.index({ startLocation: '2dsphere' }). It is required for $near and the $geoNear aggregation stage.

**How do you find documents within a certain distance of a point?**

- Before: Use $geoWithin with $centerSphere: Tour.find({ startLocation: { $geoWithin: { $centerSphere: [[lng, lat], radius] } } }). The center is [longitude, latitude], and the radius must be in radians. $geoWithin matches documents inside the shape and doesn't sort them by distance. If you need results ordered by distance, use $near or $geoNear.
- After: Use $geoWithin with $centerSphere: Tour.find({ startLocation: { $geoWithin: { $centerSphere: [[lng, lat], radius] } } }). The center is [longitude, latitude] and the radius must be in radians. It doesn't sort by distance; for that, use $near or $geoNear.

**How do you convert a distance to the radius that $centerSphere needs?**

- Before: Divide the distance by the Earth's radius in the same unit: radius = distance / 3963.2 for miles, or distance / 6378.1 for kilometers. For example, 250 miles gives 250 / 3963.2 radians. Choose the divisor from the unit the client sent, and validate that distance is a number and the unit is one you support.
- After: Divide the distance by the Earth's radius in the same unit: distance / 3963.2 for miles, or distance / 6378.1 for kilometers. For example, 250 miles is 250 / 3963.2 radians.

**How would a route like /tours-within/:distance/center/:latlng/unit/:unit handle the input?**

- Before: Read distance, latlng and unit from req.params, then split latlng on the comma into lat and lng. If either is missing or not a number, respond with a 400. Convert the distance to radians, then run the $geoWithin query with [lng, lat], in that order. Return the count and results. The coordinate order swap between the URL's lat,lng and MongoDB's lng,lat is the usual bug.
- After: Read distance, latlng and unit from req.params, split latlng on the comma into lat and lng, and respond with a 400 if any are missing or invalid. Convert the distance to radians, then run the $geoWithin query with [lng, lat], in that order. The swap between the URL's lat,lng and MongoDB's lng,lat is the usual bug.

**What does the $geoNear aggregation stage do?**

- Before: It returns documents ordered from nearest to farthest and adds the distance to each one. A typical stage is { $geoNear: { near: { type: 'Point', coordinates: [lng, lat] }, distanceField: 'distance', distanceMultiplier: 0.001 } }. It requires a geospatial index. If the collection has more than one geospatial index, you must say which one to use with the key option.
- After: It returns documents ordered from nearest to farthest and adds the distance to each one. A typical stage is { $geoNear: { near: { type: 'Point', coordinates: [lng, lat] }, distanceField: 'distance', distanceMultiplier: 0.001 } }. It requires a geospatial index.

**What are the rules and gotchas of $geoNear?**

- Before: It must be the first stage in the pipeline, so any aggregation middleware that unshifts a $match breaks it, and you have to adjust the middleware. It needs a 2dsphere index. When the near point is GeoJSON, distance is returned in meters, so use distanceMultiplier: 0.001 for kilometers or 0.000621371 for miles. Follow it with $project to keep only the fields you want.
- After: It must be the first stage in the pipeline, so any aggregation middleware that unshifts a $match breaks it. It needs a 2dsphere index. Distance comes back in meters, so use distanceMultiplier: 0.001 for kilometers.

**What is the difference between $geoWithin and $near?**

- Before: $geoWithin matches documents inside a shape, like a circle or polygon, and doesn't sort them or need an index. $near returns documents sorted from nearest to farthest, optionally with maxDistance and minDistance in meters, and requires a geospatial index. Use $geoWithin for is it inside this area, and $near for the closest N results.
- After: $geoWithin matches documents inside a shape, like a circle or polygon, and doesn't sort them. $near returns documents sorted from nearest to farthest and requires a geospatial index. Use $geoWithin for "is it inside this area", and $near for the closest results.

