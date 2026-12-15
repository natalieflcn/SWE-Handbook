# Set: Aggregation Pipeline
Description: How the aggregation pipeline works and the stages interviewers ask about: $match, $group, $unwind, $project, $addFields, $sort, $lookup and accumulators.

Q: What is the aggregation pipeline, and when would you use it instead of find?
A: The aggregation pipeline passes documents through an ordered list of stages, and each stage transforms the output of the one before. Use it when you need to compute results, such as counts, averages or grouped totals, which find can't do. In Mongoose, call Model.aggregate([stage1, stage2]).

Q: What does the $match stage do, and where should it go?
A: $match filters documents using the same query syntax as find. Put it as early as possible: it reduces the number of documents the later stages have to process, and a $match at the start of a pipeline can use an index.

Q: How does the $group stage work?
A: $group collects documents into groups by the _id expression and computes accumulators for each group: { $group: { _id: '$difficulty', num: { $sum: 1 }, avgPrice: { $avg: '$price' } } } returns one document per difficulty. Later stages must use the new field names.

Q: What does _id: null mean in $group?
A: It puts every incoming document into a single group, so the accumulators run over the whole input. It's how you get overall totals: { $group: { _id: null, total: { $sum: '$price' }, avg: { $avg: '$price' } } } returns one document. Any other value for _id, such as a field path like '$category', gives one group per distinct value.

Q: How do you count documents in a group?
A: Use $sum: 1 as the accumulator, which adds 1 for each document in the group: { $group: { _id: '$difficulty', count: { $sum: 1 } } }. $sum with a field path, like $sum: '$price', adds the field's values instead. Other accumulators include $avg, $min, $max, $first, $last, $push and $addToSet.

Q: What is the difference between $push and $addToSet in $group?
A: Both collect values into an array per group. $push adds every value, including duplicates, in the order documents arrive. $addToSet adds only unique values and doesn't guarantee order. Use $push to list all names, such as { tours: { $push: '$name' } }, and $addToSet when you only want the distinct values, such as the set of categories in a group.

Q: What does the $unwind stage do, and when do you need it?
A: $unwind takes an array field and outputs one document per element. A document with three startDates becomes three documents. You need it to group or filter by array elements, such as counting tours per month.

Q: How do you group by month using a date field?
A: Use a date operator in the group key, like $month: '$startDates', which returns the month number 1 to 12. For example: [{ $unwind: '$startDates' }, { $group: { _id: { $month: '$startDates' }, count: { $sum: 1 }, names: { $push: '$name' } } }]. There are matching operators such as $year and $dayOfWeek.

Q: What do $addFields and $project do, and how are they different?
A: $project chooses the fields in the output: 1 includes a field, 0 excludes it, and you can create computed fields. $addFields adds or overwrites fields and keeps all the others. A common use after $group is $addFields: { month: '$_id' } followed by $project: { _id: 0 }.

Q: How do you sort and limit aggregation results?
A: Add $sort and $limit stages: { $sort: { numTours: -1 } }, { $limit: 12 }. Use 1 for ascending and -1 for descending. Sort on the field names that exist at that point in the pipeline: after a $group, that means new fields such as avgPrice, not the original price.

Q: What does $lookup do?
A: $lookup performs a left outer join with another collection in the same database. You give it from, localField, foreignField and as: { $lookup: { from: 'users', localField: 'guideId', foreignField: '_id', as: 'guide' } }. Each document gets an array of matches, which you can flatten with $unwind. It is the aggregation equivalent of populate.

Q: What is the difference between populate and $lookup?
A: populate is a Mongoose feature that runs a second query by id and stitches the documents together in your app. $lookup is a pipeline stage that joins inside the database in one query. Use populate for simple cases, and $lookup when you need to filter, group or sort on the joined data.

Q: How would you find the average price and rating per difficulty, only for well-rated tours?
A: Chain stages: Tour.aggregate([{ $match: { ratingsAverage: { $gte: 4.5 } } }, { $group: { _id: '$difficulty', avgPrice: { $avg: '$price' }, avgRating: { $avg: '$ratingsAverage' } } }, { $sort: { avgPrice: 1 } }]). Match narrows the input, group computes per difficulty, and sort uses the new field.

Q: Do Mongoose schema features like casting and virtuals apply inside aggregate?
A: No. Aggregation pipelines are sent to MongoDB as written. Mongoose doesn't cast values for you, so matching an ObjectId field with a string id fails: use new mongoose.Types.ObjectId(id). Virtuals don't apply, and the results are plain objects, not documents.

Q: How can you check how a pipeline or query is executed?
A: Use explain: db.collection.find(filter).explain('executionStats'). It shows the plan and stats such as documents examined and returned. IXSCAN means an index was used, while COLLSCAN means a full collection scan.
