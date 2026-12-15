# Set: Data Modeling in MongoDB
Description: Embedding versus referencing, the three kinds of one-to-many, parent and child referencing, and how to decide for a given relationship in MongoDB.

Q: What is the difference between embedding and referencing in MongoDB?
A: Embedding stores related data inside the parent document, like locations inside a tour. Referencing stores it in its own collection and keeps its _id in the other document, like a guide's id in a tour. Embedding gives faster reads, and referencing avoids duplication.

Q: What are the pros and cons of embedding?
A: The pros are fewer queries and faster reads, because all the related data comes back in one read, and atomic updates within a single document. The cons are that you can't easily query the embedded data on its own, the same data may be duplicated across many documents, and documents can grow toward the 16 MB limit.

Q: What are the pros and cons of referencing?
A: The pros are no duplication, a single source of truth, smaller documents, and related data that can be queried and updated independently. The cons are that fetching related data takes extra queries (populate or $lookup), which is slower than one read, and nothing guarantees a reference still points to an existing document.

Q: How do you decide between embedding and referencing?
A: Embed when the relationship is one-to-few, the data is read together and rarely changes. Reference when there are many children, the relationship is many-to-many, or the data is queried or updated on its own or changes often.

Q: What are the three kinds of one-to-many in MongoDB?
A: One-to-few means a handful of items, like a few locations per tour: embed them. One-to-many means hundreds or thousands, like reviews on a tour: usually reference them. One-to-squillions means millions or unbounded, like log entries: reference, with the child pointing to the parent.

Q: What is parent referencing, and when is it the right choice?
A: In parent referencing, each child stores the id of its parent, like each review holding the tour it belongs to. The parent keeps no array, so it can't grow without bound. It is the best fit for one-to-many with large or unbounded counts.

Q: What is child referencing, and what is its main drawback?
A: In child referencing, the parent stores an array of the children's ids, like a tour holding a guides array. It works when the number of children is small and bounded. The drawback is that the array can grow without limit, so for large sets use parent referencing.

Q: What is two-way referencing, and when do you use it?
A: Two-way referencing stores ids on both sides: a tour holds its guides' ids and each guide holds the tour ids. It suits many-to-many relationships where you often start from either side. The cost is keeping both sides consistent on every change. If you mostly query from one side, one-way referencing is simpler.

Q: How do you model a many-to-many relationship in MongoDB?
A: Reference, usually with an array of ids on one side, or both sides if you query both ways. Embedding doesn't work well because both sides would be duplicated in each other. For relationships that carry their own data, such as an enrollment with a date and grade, create a separate collection that references both sides, like a join table in SQL.

Q: Why would you reference tour guides rather than embed them in each tour?
A: Guides are users that already exist in their own collection and appear in many tours, so embedding copies the same data into each tour. If a guide changes their name or email, you'd have to update every tour that embeds it, and copies could get stale. Referencing keeps one source of truth, and populate fetches the guide when you need it.

Q: Why embed locations inside a tour document?
A: Each tour has a small, bounded number of locations, they only make sense as part of that tour, and they are almost always read together with it. Embedding means one query returns the tour with its locations, with no join.

Q: Why should arrays that can grow without limit not be embedded?
A: An unbounded array makes the document bigger on every insert until it hits the 16 MB limit, and large documents are slow to read and rewrite. Reference those items from their own collection, with each pointing at its parent.

Q: When should you embed data that changes often?
A: Usually not. Each update rewrites the large parent document, and duplicated copies are hard to keep consistent. Reference frequently changing data instead. Embedding fits data that is read often and changes rarely, like an address on a profile.

Q: How do you reference another document in a Mongoose schema?
A: Use type: mongoose.Schema.ObjectId with a ref naming the model: guides: [{ type: mongoose.Schema.ObjectId, ref: 'User' }]. Mongoose stores only the ObjectIds, and the ref tells populate which collection to read. It isn't a database constraint, so MongoDB won't stop an id that matches nothing.

Q: Why is embedding documents with pre-save middleware a poor pattern for referencing related users?
A: A pre-save hook that looks up each id and replaces it with the full user copies the data into the tour. The copies go stale when the user changes, and the hook only runs on save, not on updates. Storing ids and using populate keeps one source of truth.
