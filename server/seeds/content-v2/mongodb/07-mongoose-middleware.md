# Set: Mongoose Middleware
Description: Document, query, aggregation and model middleware, what this refers to in each, and patterns like slugs, password hashing, soft delete and filtering hidden records.

Q: What is middleware in Mongoose, and what are the four types?
A: Middleware, also called hooks, are functions that run before (pre) or after (post) an operation. The four types are document, query, aggregate and model middleware. They keep rules like hashing a password or hiding deleted records in the schema.

Q: What is document middleware, and what does this refer to in it?
A: Document middleware runs around document operations, mainly save. In schema.pre('save', function () { ... }), this is the document being saved, so you can change its fields before it is written, like this.slug = slugify(this.name).

Q: Which operations trigger save middleware and which don't?
A: Pre and post save hooks run on doc.save() and Model.create(). They do not run on insertMany, updateOne, updateMany, findByIdAndUpdate or findOneAndUpdate, because those work on queries, not on a document. If a rule such as password hashing must always hold, change those fields only through save().

Q: How do you hash a password in a pre-save hook?
A: userSchema.pre('save', async function () { if (!this.isModified('password')) return; this.password = await bcrypt.hash(this.password, 12); this.passwordConfirm = undefined; }). The isModified check stops it re-hashing when the user saves something else. Clearing passwordConfirm keeps it from being stored.

Q: What is query middleware, and what does this refer to?
A: Query middleware runs before or after queries like find, findOne and deleteOne. In a pre hook, this is the Query object, not a document, so you can add conditions: tourSchema.pre('find', function () { this.find({ secret: { $ne: true } }); }). It is a good place for rules that apply to every read.

Q: Why do people register query middleware with the regex /^find/?
A: Different methods trigger different hooks: find() triggers find, while findOne() and findById() trigger findOne. The regex /^find/ matches every hook name starting with find, so one function covers them all. That way a lookup by id can't bypass a filter such as hiding deleted records.

Q: How would you implement a soft delete in Mongoose?
A: Add an active field with default: true and select: false. Instead of deleting, set it to false: User.findByIdAndUpdate(id, { active: false }). Then pre(/^find/, function () { this.find({ active: { $ne: false } }); }) hides inactive records from reads, and the data stays recoverable.

Q: How do you hide certain documents, such as secret or draft records, from all queries and aggregations?
A: For finds, use query middleware: pre(/^find/, function () { this.find({ secretTour: { $ne: true } }); }). Aggregations skip find hooks, so also add aggregate middleware: pre('aggregate', function () { this.pipeline().unshift({ $match: { secretTour: { $ne: true } } }); }).

Q: What is aggregation middleware, and what are the pitfalls?
A: Aggregation middleware runs before or after aggregate(), and this.pipeline() returns the array of stages, so you can add one at the start with unshift. The pitfall is stage order: $geoNear must be the first stage, so a hook that unshifts a $match breaks any pipeline that uses $geoNear.

Q: How do you measure how long a query takes with middleware?
A: In a pre hook, store the start time on the query: this.start = Date.now(). In a post hook, compute Date.now() - this.start and log it. This works because both hooks share the same query object as this.

Q: How do you access the document being updated or deleted in query middleware?
A: In query middleware, this is the query, not the document. Run the query in a pre hook and store the result on it: this.doc = await this.model.findOne(this.getQuery()), then read this.doc in the post hook. A typical use is recalculating a parent's average after a review is changed or deleted.

Q: How do you use this.constructor inside a post save hook?
A: In a document hook, this is the document and this.constructor is its model. So in reviewSchema.post('save', function () { this.constructor.calcAverageRatings(this.tour); }) you can call a static method on the model, even though the hook is defined before the model exists.

Q: Why use a post-save hook, not pre-save, to recalculate an average?
A: In pre save, the new document hasn't been written yet, so an aggregation over the collection won't include it and the average would be one write behind. A post save hook runs after the document is stored, so the aggregation sees it. The same logic applies to updates and deletes, where you read the document in pre middleware and recalculate in post.

Q: How does validateBeforeSave interact with pre-save middleware?
A: Validation runs as a built-in pre save step before your own hooks. Passing { validateBeforeSave: false } to save() skips validation, but not your own hooks, so password hashing still runs. That is why the isModified check matters.
