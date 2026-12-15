# Set: Populate and Computed Fields
Description: Mongoose populate and virtual populate, controlling what gets populated, avoiding circular populates, and keeping aggregated values like ratings up to date.

Q: What does populate do in Mongoose?
A: populate replaces ObjectId references with the actual documents from the referenced collection. If a tour stores guide ids, Tour.findById(id).populate('guides') returns the full guide documents. Mongoose does it with a second query, so it is not a database join. It only works on fields that have a ref in the schema.

Q: How do you control which fields populate returns?
A: Pass an options object with path and select: .populate({ path: 'guides', select: 'name role photo' }), or exclude with '-__v'. This keeps sensitive or noisy fields out of the response. You can also use match to filter the populated documents.

Q: How can you populate a field automatically on every find?
A: Add query middleware: tourSchema.pre(/^find/, function () { this.populate({ path: 'guides', select: '-__v' }); }). Every find now populates guides without the controller asking. The cost is that every read pays for the extra query, even when it isn't needed.

Q: What is virtual populate, and why use it?
A: Virtual populate lets you populate documents that reference the current one, without storing an array of their ids. The tour defines tourSchema.virtual('reviews', { ref: 'Review', foreignField: 'tour', localField: '_id' }), and then Tour.findById(id).populate('reviews') works. It avoids an array that can grow.

Q: What is the problem with populating in both directions, and how do you avoid it?
A: If a review populates its tour and a tour populates its reviews, you can end up with a loop of populates, wasted queries and very large responses. Avoid it by populating only the direction you need. Auto-populate hooks on both models are the most common cause.

Q: What are the performance costs of populate?
A: Each populate adds at least one extra query, so a list endpoint with several populated paths can be slow. Reduce the cost by selecting only the needed fields, populating only on detail routes, or using lean(). For heavy joins, $lookup in an aggregation is an alternative.

Q: How would you keep an average rating stored on a parent document up to date?
A: Store ratingsAverage and ratingsQuantity on the parent and recalculate them whenever a review is created, updated or deleted. A static method on Review runs an aggregation with $sum: 1 and $avg: '$rating' and writes the result to the Tour. Hooks on review save, update and delete call it.

Q: What bug appears when the last review of a tour is deleted?
A: The aggregation returns an empty array, so stats[0] is undefined and reading stats[0].nRating throws. Check stats.length first: if there are results, write them; otherwise reset to defaults, such as ratingsQuantity: 0. Any aggregation that may match nothing needs this guard.

Q: Why denormalize an average into the parent instead of computing it on each read?
A: Computing it on each read means an aggregation over all reviews every time a tour is listed, which is slow. Storing the average and count on the tour makes reads cheap, and you pay a small cost on each write to update them. The risk is the stored value drifting if some write skips the update hook.

Q: How do you prevent a user from posting two reviews for the same tour?
A: Create a compound unique index on both fields: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). The pair must be unique together. A second review from the same user for the same tour fails with an E11000 duplicate key error, which you can turn into a clear 400 or 409.

Q: What is a common way to avoid N+1 queries when listing parents with children?
A: Don't load children in a loop. Use populate on the list query, which fetches them in one extra query, or use $lookup in an aggregation. Looping with findById per row sends one query per parent, so 100 parents mean 101 queries.
