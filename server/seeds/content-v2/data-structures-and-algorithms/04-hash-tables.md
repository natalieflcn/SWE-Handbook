# Set: Hash Tables
Description: How hash tables work under the hood: hash functions, collisions, separate chaining versus open addressing, load factor and resizing, and when a hash table is the right tool.

Q: What makes a good hash function, and how does one turn a key into an index?
A: A hash function turns a key into a number, and you take it modulo the table size to get an index. It must give the same result for the same key, be fast, and spread keys evenly. It's one-way, so you can't get the key back from the index.

Q: Why is a hash table lookup O(1) on average but O(n) in the worst case?
A: Hashing the key and jumping to its slot is constant time, and with evenly spread keys each slot holds only a few items. In the worst case every key lands in the same slot and you search all n items. A good hash function makes that unlikely, so you quote O(1) on average.

Q: What is a collision, and why can't you avoid them?
A: A collision is when two different keys hash to the same index. They're unavoidable because there are far more possible keys than slots. A better hash function reduces them but can't eliminate them, so every hash table needs a collision strategy. The two common ones are separate chaining and open addressing.

Q: How does separate chaining work?
A: Each slot holds a small list of the key-value pairs that hash to that index. To get a key, hash it, then scan that slot's list for a match. Setting and deleting work the same way. It's simple and keeps working even when the table is quite full.

Q: How does open addressing with linear probing work?
A: Every pair is stored directly in the table array. If the target slot is taken, you check the next slot, then the next, until you find an empty one. Lookup follows the same path. Its weakness is clustering, where runs of full slots grow and slow things down.

Q: What are the trade-offs between separate chaining and open addressing?
A: Chaining handles a full table well and deletes easily, but uses extra memory for the lists. Open addressing keeps everything in one array, which is compact, but it slows down sharply when the table fills up. Textbooks often use chaining because it's easier to explain.

Q: What is the load factor, and why do hash tables resize?
A: Load factor is the number of stored items divided by the number of slots. As it rises, collisions grow and lookups slow down. Past a threshold (often around 0.7), the table allocates a bigger array and rehashes every key into it. That's O(n) occasionally, but operations stay O(1) amortized.

Q: Why do hash tables often use a prime number for the table size or multiplier?
A: Keys often follow patterns, like all being multiples of the same number, and a table size that shares factors with that pattern sends many keys to the same few slots. A prime size or multiplier breaks those patterns and spreads keys more evenly. It's a classic textbook technique, so say it reduces clustering, not that it's required.

Q: How would you get all the keys of a hash table, and in what order do they come out?
A: Loop over every slot, and for each slot loop over its pairs, collecting the keys. The order depends on the hash values, so it looks random and isn't sorted. JavaScript's Map keeps insertion order, but a hash table you write yourself doesn't unless you add that.

Q: How would you check whether two arrays share a common value?
A: Nested loops compare every pair, which is O(a * b). Better: put the first array's values in a Set or object, then loop through the second array and check membership, which is O(a + b) time and O(a) space. This works because lookups in a hash table are O(1) on average. It's the classic example of trading memory for speed with a hash table.

Q: When would you use a hash table, and when would you pick something else?
A: Use a hash table when you need fast lookup, insert and delete by key and don't care about order: counting, caching, spotting duplicates. Pick a balanced BST or sorted array when you need sorted order or range queries.

Q: Is hashing in a hash table the same as hashing a password?
A: No, they share the idea of a one-way function but have different goals. A hash table's function must be very fast and spread keys evenly, and it needn't resist attackers. A password hash, like bcrypt or Argon2, is deliberately slow and salted so attackers can't guess or reverse it cheaply. Never use a hash-table-style function to store passwords.
