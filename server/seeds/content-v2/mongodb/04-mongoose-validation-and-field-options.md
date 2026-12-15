# Set: Mongoose Validation and Field Options
Description: Built-in and custom validators, when validators run, runValidators, unique, select false, setters and the validation errors you will see.

Q: What is validation in Mongoose, and when does it run?
A: Validation checks a document against the rules in its schema, such as required fields and ranges, before Mongoose writes it. It runs automatically on save() and create(), but not on most update methods unless you ask. A failure rejects with a ValidationError.

Q: What built-in validators does Mongoose have?
A: required works on any type. min and max apply to numbers and dates. minlength, maxlength, match (a regex) and enum apply to strings, and enum restricts a value to a list, such as ['easy', 'medium', 'difficult']. Each can take an array with a custom error message: min: [1, 'Rating must be at least 1'].

Q: How do you write a custom validator?
A: Add a validate property with a function that returns true if the value is valid: validate: { validator: function (v) { return v.length > 0; }, message: 'Cannot be empty' }. With a regular function, this is the document being saved, so a validator can compare fields. A library such as validator.js has ready-made checks like isEmail.

Q: Why do validators not run on findByIdAndUpdate, and how do you fix it?
A: Update methods like findByIdAndUpdate and updateOne work on a query, not on a document, so validators don't run by default. Pass { runValidators: true } to turn them on. Be aware that this is not the document in these validators, so ones that compare two fields can misbehave.

Q: How would you validate that password and passwordConfirm match?
A: Put a custom validator on passwordConfirm that compares it with this.password: validate: { validator: function (el) { return el === this.password; }, message: 'Passwords do not match' }. It only works on save() and create(), so change passwords by loading the user and calling save().

Q: Is unique a validator in Mongoose?
A: No. unique: true is a shortcut that asks MongoDB to build a unique index. A duplicate is rejected by MongoDB with an E11000 duplicate key error, which is not a ValidationError. Existing duplicate data would stop the index from being created.

Q: What errors do you commonly get from Mongoose and MongoDB, and what do they mean?
A: A CastError means a value couldn't be converted to the schema type, like a malformed ObjectId in findById('abc'). A ValidationError means a schema validator failed. Error code 11000 is a duplicate key on a unique index. In an API, return 400 or 409 instead of a 500.

Q: What does select: false do, and how do you read the field when you need it?
A: select: false excludes a field from query results by default, which keeps password hashes out of find results. When you need it, add it back: User.findOne({ email }).select('+password'). A document you just created still has it in memory, so remove it before sending a response.

Q: What is a setter in Mongoose, and how would you round a value with one?
A: A setter is a function on a schema field that transforms the value when it is set, before it is stored. To round a rating to one decimal: ratingsAverage: { type: Number, set: val => Math.round(val * 10) / 10 }. Built-in setters include lowercase, uppercase and trim.

Q: How do you make a field required with a custom message, and enforce allowed values?
A: Pass an array with the message: name: { type: String, required: [true, 'A tour must have a name'] }. For allowed values, use enum with a message: difficulty: { type: String, enum: { values: ['easy', 'medium', 'difficult'], message: 'Difficulty is either easy, medium or difficult' } }.

Q: What does { validateBeforeSave: false } do, and when is it appropriate?
A: It tells save() to skip schema validation. You use it for internal writes of a partial document, like setting a password reset token on a user without the other required fields. Never use it for data that came straight from a client.
