# Set: Mongoose Schemas and Models
Description: Connecting with Mongoose, what schemas and models are, schema types, defaults, strict mode and how model names map to collections.

Q: How do you connect to MongoDB with Mongoose, and why start the server after the connection?
A: Call await mongoose.connect(uri), which returns a promise, so wrap it in an async function and handle errors with try/catch. Start app.listen after it resolves, or exit if it fails, so the server never accepts requests it can't serve. Connect once at startup, and all queries share that connection.

Q: What's the difference between a Mongoose schema and a model?
A: A schema describes the shape of documents: field names, types, defaults and validators. A model is compiled from a schema with mongoose.model('Tour', tourSchema), and it is what you use to query and save: Tour.find(), Tour.create().

Q: How does Mongoose pick the collection name for a model?
A: Mongoose lowercases and pluralizes the model name, so mongoose.model('User', schema) uses the users collection. To use a different name, pass it as the third argument to mongoose.model.

Q: Why do schema fields have types?
A: Types tell Mongoose how to store and cast a field. Common ones are String, Number, Boolean, Date and ObjectId. Mongoose casts the string '42' to the number 42 for a Number field, and throws a cast error for something like 'abc'.

Q: How do you define nested objects, arrays and subdocuments in a schema?
A: A nested object like address: { city: String } is stored inside the document with no _id of its own. An array of types like tags: [String] stores a list. An array of schemas like comments: [commentSchema] creates subdocuments, each with its own _id.

Q: How do you set default values, and why use them?
A: Add a default to the field: createdAt: { type: Date, default: Date.now }. Pass the function itself, not Date.now(), so it runs for each new document instead of once at startup. Defaults apply when the field is undefined at creation, so clients don't have to send every field.

Q: What happens to fields that aren't in the schema?
A: By default, Mongoose runs in strict mode and silently drops fields that aren't in the schema. That protects the collection from unexpected data, such as a client sending role: 'admin' in a request body. Set strict: 'throw' to raise an error instead.

Q: What does the timestamps option do?
A: Passing { timestamps: true } as a schema option makes Mongoose add createdAt and updatedAt date fields and maintain them for you. createdAt is set on insert and updatedAt each time the document is updated. It replaces hand-written createdAt defaults and pre-save hooks.

Q: What does mongoose.model('User', userSchema) return, and what happens if you call it twice with the same name?
A: It returns the compiled model class and registers it under that name. Calling it again with the same name and a different schema throws an OverwriteModelError. Exporting the model once from its own module and importing it avoids the problem.

Q: What is a schema option, and which ones come up most?
A: Schema options are the second argument to new Schema(definition, options). The common ones are timestamps, strict, collection to name the collection, and toJSON and toObject with virtuals: true to include virtuals in the output.

Q: What is the __v field in Mongoose documents?
A: It is the version key, which Mongoose adds to every document. It helps Mongoose detect conflicting changes to arrays. It is an internal detail, so many APIs hide it with select: false on the field or a '-__v' selection.
