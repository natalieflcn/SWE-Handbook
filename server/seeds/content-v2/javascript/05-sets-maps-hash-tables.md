# Set: Sets, Maps & Hash Tables
Description: JavaScript's built-in collections: how Sets and Maps work, when to use them instead of arrays and objects, WeakMap, and how hash tables work.

Q: What are JavaScript's main built-in data structures, and when do you use each?
A: Arrays, objects, Sets and Maps. Use an array for an ordered list with index access. Use an object for a record with named properties, or for JSON data. Use a Set when values must be unique and you need fast lookups. Use a Map for key-value pairs with non-string keys or frequent additions and removals.

Q: What is a Set?
A: A Set is a collection of unique values; adding a value that's already there does nothing. It keeps insertion order, is iterable with for...of, and has no indexes. Its main methods are add, has, delete and clear, and size gives the count. has is O(1) on average, compared with O(n) for array.includes.

Q: How do you remove duplicates from an array?
A: Pass it through a Set and spread it back into an array: [...new Set(arr)]. The Set keeps only unique values, in the order they first appeared. This works for primitives; objects are compared by reference, so two different objects with the same contents both stay.

Q: When would you use a Set instead of an array?
A: When values must be unique, or when you check membership often. set.has(x) is O(1) on average, while array.includes(x) scans the whole array, which adds up inside loops. A typical example is tracking ids you've already seen. If you need indexes or duplicates, stick with an array.

Q: What set operations does JavaScript support?
A: Newer JavaScript Sets have union (values in either), intersection (values in both) and difference (values in the first but not the second), each returning a new Set. Older code did it with filter and has, like [...a].filter(x => b.has(x)).

Q: What is a Map?
A: A Map stores key-value pairs where keys can be any type, including objects and numbers, without converting them to strings. You use set, get, has, delete and clear, and size gives the number of entries. It keeps insertion order and is directly iterable with for...of.

Q: What's the difference between a Map and an object?
A: Map keys can be any type, while object keys are always strings or symbols. Maps have a size property and are directly iterable, while objects need Object.keys or Object.entries. Maps handle frequent additions and deletions well and have no inherited keys. Objects are better for fixed records, JSON and methods.

Q: When would you choose a Map over an object?
A: When keys aren't strings, such as DOM elements or objects; when keys come from user input, since a Map can't clash with inherited properties like __proto__; when you add and remove entries often; or when you need the count, or to iterate in insertion order. If the data has a known shape or needs to be sent as JSON, I use an object.

Q: How do you iterate over a Map or a Set?
A: Both work with for...of. A Map yields [key, value] pairs, so you destructure them: for (const [key, value] of map). Both also have keys(), values(), entries() and forEach.

Q: How do you convert between Maps, Sets, arrays and objects?
A: Spread or Array.from turns them into arrays: [...set], [...map] (which gives [key, value] pairs), [...map.keys()] or [...map.values()]. Going the other way, new Set(array) and new Map(entries) accept any iterable. new Map(Object.entries(obj)) converts an object to a Map, and Object.fromEntries(map) converts a Map back to an object.

Q: What is a WeakMap, and when would you use one?
A: A WeakMap is a Map whose keys must be objects and are held weakly: if nothing else references a key, it can be garbage collected along with its value. It isn't iterable and has no size. It's useful for attaching extra data or a cache to objects, like DOM nodes, without causing memory leaks.

Q: What is a hash table?
A: A hash table stores key-value pairs in an array. A hash function turns each key into an index, so lookups, inserts and deletes take O(1) time on average. When two keys land on the same index, called a collision, it's handled by chaining, which keeps a list at each index. Many collisions slow it toward O(n).

Q: How do objects and Maps relate to hash tables in JavaScript?
A: Both work as hash tables, with O(1) lookups on average. Objects are fine for simple string keys, but numbers become strings and inherited properties can clash with your keys. Map is the dedicated hash table: any key type, insertion order, a size property and better performance for frequent changes.

Q: How would you implement a hash table yourself?
A: Use an array of buckets and a hash function that turns a key into a number, then take it modulo the array length to get an index. Each bucket holds a list of [key, value] pairs to handle collisions. get, set and delete hash the key and then search that bucket. If the table gets too full, resize it and rehash the entries.

Q: What's the time complexity of common operations on arrays, objects, Sets and Maps?
A: Reading an array by index and push and pop are O(1). Searching an array with includes or find is O(n), and so are shift and unshift. Lookups, inserts and deletes on objects, Maps and Sets are O(1) on average, so converting an array to a Set before repeated lookups is much faster.

Q: Do objects keep their keys in order?
A: Yes, with a catch: integer-like keys come first in ascending order, then string keys in the order they were added. So { b: 1, 2: 'x', a: 2, 1: 'y' } has the keys '1', '2', 'b', 'a'. If you need strict insertion order for every key, use a Map.
