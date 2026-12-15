# Set: Mongoose CRUD and Queries
Description: Creating, finding, updating and deleting with Mongoose models, how queries execute, save versus update methods, and common pitfalls like missing await and CastError.

Q: How do you create documents with Mongoose, and what happens during create?
A: Model.create(data) builds a document, validates it against the schema, applies defaults, saves it and resolves with the saved document. It also accepts an array to create several. The alternative is const doc = new Model(data); await doc.save(), which lets you change the document before saving.

Q: What do find, findOne and findById return?
A: find(filter) resolves to an array of documents, which is empty if nothing matches, even for a single match. findOne(filter) and findById(id) resolve to one document, or null if none exists. Always handle the null case, usually with a 404, instead of assuming the document exists. findById(id) is shorthand for findOne({ _id: id }).

Q: What happens if you forget await on a Mongoose query?
A: You get a Query object instead of data, so properties like tour.name are undefined. Worse, the query might never run, because a Mongoose query only executes when it is awaited or you call .then() or .exec(). Errors also won't reach your try/catch.

Q: Is a Mongoose query a promise?
A: Not exactly. A Query is a thenable: it has a then method, so await works on it, but it is not a real Promise, and it doesn't run until it is awaited or you call exec(). Because it is lazy, you can build it step by step: let q = Tour.find(); q = q.sort('price').limit(10); then await q.

Q: How do you update a document with findByIdAndUpdate, and what does the returnDocument option do?
A: findByIdAndUpdate(id, update, options) finds the document, applies the update and by default returns the document as it was before the change. To get the updated one, pass { returnDocument: 'after' } (the older { new: true } also works). Add runValidators: true so the schema rules apply. It resolves with null if the id doesn't exist.

Q: What is the difference between updating with save() and with findByIdAndUpdate()?
A: With save(), you load the document, change it and save it, so validators, defaults and save middleware all run. findByIdAndUpdate is one database operation and faster, but document middleware doesn't run. Use save() when your logic relies on middleware, such as hashing a password.

Q: How do you delete a document in Mongoose?
A: findByIdAndDelete(id) removes the document and returns it, or null if it didn't exist. deleteOne and deleteMany remove by filter. For a missing document, return a 404. A soft delete, which marks the record inactive, is often safer if users may need it back.

Q: What does the select, sort, limit and skip chain do on a Mongoose query?
A: They shape the query before it runs. select('name price') or select('-secret') picks fields, sort('-price name') orders by price descending then name, limit(10) caps the count, and skip(20) skips documents. Together, skip and limit paginate: skip = (page - 1) * limit. They return the query, so you can chain them in any order before awaiting.

Q: How do you handle an invalid ObjectId passed to findById?
A: Mongoose throws a CastError, because a string like 'abc' can't be cast to an ObjectId. Catch it in your error handler and send a 400, or check first with mongoose.isValidObjectId(id). A valid id that doesn't exist is different: findById returns null, so send a 404.

Q: What does lean() do, and when would you use it?
A: lean() makes Mongoose return plain JavaScript objects instead of full Mongoose documents. It is faster and uses less memory because it skips building documents with getters, virtuals and methods. Use it for read-only endpoints that return lots of data. You lose document features: no save(), no virtuals by default and no change tracking.

Q: How does insertMany differ from create with an array?
A: insertMany sends one bulk insert, so it is much faster for large batches, but it skips pre and post save middleware, so things like password hashing won't run. Model.create([...]) saves each document through save(), so middleware runs, at the cost of more round trips.

Q: How do you count documents or check if one exists in Mongoose?
A: Model.countDocuments(filter) returns how many documents match. To check existence without loading the document, use Model.exists(filter), which resolves with an object containing the _id, or null. Avoid fetching a full list and checking its length just to count.
