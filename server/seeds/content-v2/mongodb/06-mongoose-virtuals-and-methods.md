# Set: Mongoose Virtuals, Instance Methods and Statics
Description: Computed virtual properties, adding instance methods and static methods to a schema, and the User model's password helper as a worked example.

Q: What is a virtual property in Mongoose, and why use one?
A: A virtual is a property computed on the fly and never stored in MongoDB. Use it for values derived from stored fields, like fullName from firstName and lastName. Define it with schema.virtual('durationWeeks').get(function () { return this.duration / 7; }), using a regular function.

Q: Why doesn't a virtual show up in JSON output, and how do you fix it?
A: By default, virtuals are not included when a document is converted with toJSON or toObject, which happens when you send it with res.json. Enable them in the schema options: new Schema(definition, { toJSON: { virtuals: true }, toObject: { virtuals: true } }).

Q: Can you query or filter by a virtual property?
A: No. A virtual only exists in Mongoose, not in the database, so MongoDB can't filter, sort or index on it. Tour.find({ durationWeeks: 2 }) matches nothing. Filter on the underlying fields instead, or store the value as a real field.

Q: What is the difference between an instance method and a static method in Mongoose?
A: An instance method is added to schema.methods and called on a document, like user.correctPassword(...). A static is added to schema.statics and called on the model, like Review.calcAverageRatings(tourId). Use instance methods for one document and statics for logic across a collection.

Q: How would you implement a method that checks a password against its hash?
A: Add an instance method that wraps bcrypt: userSchema.methods.correctPassword = async function (candidate, userPassword) { return await bcrypt.compare(candidate, userPassword); }. The hash is passed in because the password field has select: false.

Q: Why must you call select('+password') when logging a user in?
A: The password field has select: false, so User.findOne({ email }) leaves it out of the result. To compare the submitted password you need the stored hash, so you add it back with User.findOne({ email }).select('+password'). Everywhere else, the hash stays out of results by default, which reduces the chance of leaking it in an API response.

Q: Can you give an example of using a static method to keep a computed value up to date?
A: A common one is a rating average. A static like Review.statics.calcAverageRatings = async function (tourId) { ... } runs this.aggregate to group reviews by tour and average the rating, then updates the tour. A post save hook calls it after each review is saved.

Q: Why can't you use an arrow function for virtuals, methods and middleware?
A: Arrow functions don't have their own this; they inherit it from the surrounding scope. Mongoose sets this to the document, query or model when it calls your function, so an arrow function would get the wrong this. Use a regular function for virtuals, methods, statics and middleware.

Q: What is the difference between a virtual and a regular field with a getter?
A: A virtual isn't stored at all and is computed from other fields. A regular field with a get function is stored, and the getter only transforms the value when it is read, for instance to format it. Use a virtual when the value is derived, and a getter when the stored value just needs formatting.

Q: How do you add a custom query helper or shortcut to a model?
A: The simplest way is a static, like tourSchema.statics.findCheap = function () { return this.find({ price: { $lt: 100 } }); }, called as Tour.findCheap(). Either way, common filters live in one place instead of being repeated in controllers.
