# Set: MongoDB Shell, CRUD and Query Operators
Description: Using mongosh to create, read, update and delete documents, with query operators, projection, sorting and the difference between update and replace.

Q: How do you start the MongoDB shell, and how do you move between databases?
A: Run mongosh with a connection string. Inside it, use dbName switches to a database, show dbs lists databases, show collections lists the collections, and db shows the current database. A database is only created when you first write data to it, so use alone creates nothing.

Q: How do you insert one document or many?
A: Use db.collection.insertOne({ ... }) for one document and db.collection.insertMany([{ ... }, { ... }]) for several in one call. Both return the generated _id values, and the collection is created automatically on the first insert. insertMany stops at the first error by default; pass { ordered: false } to keep going.

Q: How do you read documents with find and findOne?
A: db.collection.find(filter) returns a cursor over all documents that match the filter, and find() with no argument matches everything. findOne(filter) returns just the first match as a document, or null. A filter like { role: 'admin' } matches on equal field values.

Q: What are the comparison operators in MongoDB queries?
A: $gt is greater than, $gte is greater than or equal, $lt is less than, $lte is less than or equal, $eq is equal and $ne is not equal. They go inside the field's condition: db.tours.find({ price: { $lt: 500 } }). Combine two on one field for a range, such as { price: { $gte: 100, $lte: 500 } }. $in and $nin match a field against a list of values.

Q: How do you write an AND query and an OR query?
A: AND is the default: put several fields in one filter and all must match, like find({ difficulty: 'easy', price: { $lt: 500 } }). For OR, use find({ $or: [ { price: { $lt: 100 } }, { rating: { $gt: 4.5 } } ] }). A common mistake is passing a second condition as a second argument to find, which is the projection, not a filter.

Q: How do you query nested fields and arrays?
A: Use dot notation in quotes for nested fields: find({ 'address.city': 'Paris' }). For an array field, find({ tags: 'sql' }) matches documents where the array contains that value. Use $in for any of several values, $all for all of them, and $elemMatch when several conditions must hold on the same array element.

Q: What is projection, and how do you use it?
A: Projection is the second argument to find and chooses which fields come back. { name: 1, price: 1 } returns only those fields plus _id, and { password: 0 } returns everything except that field. You can't mix including and excluding, except for _id.

Q: How do you sort, limit and skip results in MongoDB?
A: Chain them on the cursor: db.tours.find().sort({ price: 1 }).skip(20).limit(10). Sort with 1 for ascending and -1 for descending. Skip and limit give you pagination, but skip gets slower with large offsets because MongoDB still walks past the skipped documents.

Q: How do you update documents, and what does $set do?
A: updateOne(filter, update) changes the first match and updateMany changes all matches. $set sets the fields you give and leaves the rest untouched: updateOne({ _id: id }, { $set: { price: 599 } }). Other operators include $inc, $unset, $push and $pull.

Q: What does upsert do in an update?
A: Upsert means update or insert. With { upsert: true } as the third argument, MongoDB updates the matching document, or inserts a new one built from the filter and the update if nothing matches. It is useful for "create if missing" writes.

Q: What's the difference between updateOne and replaceOne?
A: updateOne changes only the fields you name through operators like $set and keeps everything else. replaceOne(filter, newDoc) swaps the whole document for the one you pass, keeping only the _id, so any fields not in the replacement are lost.

Q: How do you delete documents in MongoDB?
A: deleteOne(filter) removes the first match and deleteMany(filter) removes all matches. deleteMany({}) empties the collection but keeps it, while drop() removes the collection itself. Deletes can't be undone without a backup, so check the filter with find first.
