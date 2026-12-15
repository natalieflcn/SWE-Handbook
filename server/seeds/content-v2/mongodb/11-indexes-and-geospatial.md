# Set: Indexes and Geospatial Queries
Description: Creating and checking indexes in MongoDB and Mongoose, compound and unique indexes, and GeoJSON, 2dsphere indexes, $geoWithin and $geoNear queries.

Q: What indexes does MongoDB create by default?
A: Every collection has a unique index on _id, created automatically and impossible to drop. All other indexes you create yourself. Queries on _id are fast without any work, while a query on another field scans the whole collection unless there's an index on it. You can see them with db.collection.getIndexes() in mongosh.

Q: How do you create indexes in MongoDB and in Mongoose?
A: In mongosh, db.tours.createIndex({ price: 1 }) creates an ascending index, and -1 is descending. In Mongoose, define it on the schema: tourSchema.index({ price: 1 }), or add index: true on a field. Mongoose creates the index when the model starts up.

Q: How do you create a compound or unique index?
A: List several fields in one index: schema.index({ price: 1, ratingsAverage: -1 }) for a compound index. Add { unique: true } to enforce that the combination is unique: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). Field order matters, because the index is used from the left.

Q: How do you check whether a query uses an index?
A: Run explain: db.tours.find({ price: { $lt: 500 } }).explain('executionStats'). IXSCAN in the plan means an index was used, and COLLSCAN means a full scan. If totalDocsExamined is far bigger than nReturned, an index is missing or wrong.

Q: How do you remove an index?
A: In mongosh, use db.collection.dropIndex('name') or dropIndex({ price: 1 }), and getIndexes() lists the names. If you remove an index from a Mongoose schema, Mongoose does not drop it from the database for you, so you must drop it yourself.

Q: What error do you get when a unique index is violated?
A: MongoDB rejects the write with an E11000 duplicate key error, code 11000. Mongoose passes it through as a MongoServerError, not a ValidationError. Catch code 11000 in your error handler and return a 409 or 400 with a friendly message, such as that the email is already in use.

Q: How does MongoDB store geospatial data?
A: As GeoJSON: a type such as Point, plus a coordinates array in [longitude, latitude] order. In Mongoose: startLocation: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: [Number] }. Longitude comes first, which is a common source of bugs.

Q: Why is the nested type field written as type: { type: String } in a GeoJSON schema?
A: In a Mongoose schema, type is a reserved key that declares a field's type. GeoJSON needs a real field called type holding the string 'Point', so you write type: { type: String, enum: ['Point'] }. Without the nesting, Mongoose would read the object as a type declaration.

Q: What is a 2dsphere index, and when is it required?
A: A 2dsphere index supports queries on a sphere, like the Earth, using GeoJSON points. Create it with tourSchema.index({ startLocation: '2dsphere' }). It is required for $near and the $geoNear aggregation stage.

Q: How do you find documents within a certain distance of a point?
A: Use $geoWithin with $centerSphere: Tour.find({ startLocation: { $geoWithin: { $centerSphere: [[lng, lat], radius] } } }). The center is [longitude, latitude] and the radius must be in radians. It doesn't sort by distance; for that, use $near or $geoNear.

Q: How do you convert a distance to the radius that $centerSphere needs?
A: Divide the distance by the Earth's radius in the same unit: distance / 3963.2 for miles, or distance / 6378.1 for kilometers. For example, 250 miles is 250 / 3963.2 radians.

Q: How would a route like /tours-within/:distance/center/:latlng/unit/:unit handle the input?
A: Read distance, latlng and unit from req.params, split latlng on the comma into lat and lng, and respond with a 400 if any are missing or invalid. Convert the distance to radians, then run the $geoWithin query with [lng, lat], in that order. The swap between the URL's lat,lng and MongoDB's lng,lat is the usual bug.

Q: What does the $geoNear aggregation stage do?
A: It returns documents ordered from nearest to farthest and adds the distance to each one. A typical stage is { $geoNear: { near: { type: 'Point', coordinates: [lng, lat] }, distanceField: 'distance', distanceMultiplier: 0.001 } }. It requires a geospatial index.

Q: What are the rules and gotchas of $geoNear?
A: It must be the first stage in the pipeline, so any aggregation middleware that unshifts a $match breaks it. It needs a 2dsphere index. Distance comes back in meters, so use distanceMultiplier: 0.001 for kilometers.

Q: What is the difference between $geoWithin and $near?
A: $geoWithin matches documents inside a shape, like a circle or polygon, and doesn't sort them. $near returns documents sorted from nearest to farthest and requires a geospatial index. Use $geoWithin for "is it inside this area", and $near for the closest results.
