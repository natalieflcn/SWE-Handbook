# data-structures-and-algorithms: before and after

90 answers changed, 53 left as they were (not listed).

## Big O Notation (01-big-o-notation.md)

**What is Big O notation, and why do engineers care about it?**

- Before: Big O describes how an algorithm's running time or memory use grows as the input size grows. It counts steps, not seconds, so it ignores hardware and lets you compare two solutions fairly. It tells you ahead of time whether code that is fine for 100 items will fall over at a million. For example, O(n) work grows in a straight line with the input, while O(n²) work grows much faster.
- After: Big O describes how an algorithm's running time or memory use grows as the input grows. It counts steps, not seconds, so you can compare solutions without caring about hardware. For example, O(n) grows in a straight line, while O(n²) grows much faster.

**Is Big O the same as worst case?**

- Before: Not exactly. Big O is an upper bound on growth. Best, average and worst case are a separate question about which input you analyze. Linear search is O(1) in its best case (item is first) and O(n) in its worst case, and you can write a Big O for each. In interviews, saying "Big O" usually means the worst case unless you say otherwise. Omega is the lower bound and Theta is a tight bound, but you rarely need them in a screen.
- After: Not exactly. Big O is an upper bound on how fast the cost grows, while best, average and worst case describe which input you analyze. Linear search is O(1) in its best case (the item is first) and O(n) in its worst case. In interviews, "Big O" usually means the worst case unless you say otherwise.

**What is O(n²)? Does it grow exponentially?**

- Before: O(n²) is quadratic time, usually a loop inside a loop over the same input, like comparing every pair of items. It grows fast, but it isn't exponential. Exponential means the input is in the exponent, like O(2^n), which is far worse. With n = 1,000, O(n²) is a million steps; O(2^n) is more than the number of atoms in the universe.
- After: O(n²) is quadratic time, usually a loop inside a loop over the same input, like comparing every pair of items. It grows fast, but it isn't exponential. Exponential, like O(2^n), puts the input in the exponent and is far worse. With n = 1,000, O(n²) is a million steps.

**How do you work out the Big O of a function?**

- Before: Walk through the code and count how work scales with the input. Sequential loops add, nested loops multiply, a loop that halves its range is log n, and constant-time statements are ignored. Then drop constants and keep the biggest term. Also check the cost of built-in calls inside a loop: an includes() or indexOf() inside a for loop makes the whole thing O(n²).
- After: Count how the work scales with the input. Sequential loops add, nested loops multiply, and a loop that halves its range is log n. Then drop constants and keep the biggest term. Watch for includes() or indexOf() inside a loop, which makes it O(n²).

**Why are push and pop O(1) on a JavaScript array, but shift and unshift O(n)?**

- Before: push and pop touch only the end, so no other item moves. shift and unshift change the front, so every other item has to be re-indexed and moved by one position. splice in the middle is O(n) for the same reason. This is why an array is a poor queue at large sizes. The full table of collection costs is in the JavaScript subject.
- After: push and pop touch only the end, so no other item moves. shift and unshift change the front, so every other item has to move by one position. splice in the middle is O(n) for the same reason. That's why an array is a poor queue at large sizes.

**What does amortized O(1) mean?**

- Before: It means a single operation can occasionally be expensive, but the average cost over many operations is constant. Pushing onto a dynamic array is the usual example. Most pushes are O(1), but when the underlying storage is full the array grows and copies everything, which is O(n). Because that happens rarely, the average cost per push is still O(1). Hash table inserts with resizing work the same way.
- After: A single operation can occasionally be expensive, but the average cost over many operations is constant. Pushing onto a dynamic array is the usual example: most pushes are O(1), and only when the array is full does it grow and copy everything, which is O(n). That's rare, so the average cost per push is still O(1).

## Linked Lists (02-linked-lists.md)

**What's the difference between an array and a linked list, and when would you choose each?**

- Before: An array keeps items in a block of memory with indices, so reading by index is O(1), but inserting or removing near the front or middle is O(n) because items shift. A linked list stores nodes that each point to the next one, so there are no indices: finding an item is O(n), but inserting or removing at a known node or at the head is O(1). Default to arrays. Use a linked list when you add and remove at the front often and rarely need index access.
- After: An array keeps items in one block with indices, so reading by index is O(1), but inserting near the front or middle is O(n) because items shift. A linked list is nodes pointing to the next one, so finding an item is O(n), but inserting or removing at the head is O(1). Default to arrays.

**What does a singly linked list node look like, and how do you build the list in JavaScript?**

- Before: A node holds a value and a next pointer, which is null on the last node. A Node class avoids repeating that shape: class Node { constructor(value) { this.value = value; this.next = null; } }. The list keeps a head (first node), usually a tail (last node), and a length. An empty list has head and tail set to null; the first node you add becomes both head and tail.
- After: A node holds a value and a next pointer, which is null on the last node: class Node { constructor(value) { this.value = value; this.next = null; } }. The list keeps a head, usually a tail, and a length. An empty list has head and tail set to null.

**What is a pointer (reference) in a linked list, and what happens if you lose the head?**

- Before: A pointer is a reference to another object in memory. Nodes link to each other through these references, and the list is reachable only through head (and tail). If you set head to null or reassign it without keeping the rest, nothing references the nodes anymore. JavaScript's garbage collector then frees them, so the data is gone. Always save a reference before you overwrite a pointer.
- After: A pointer is a reference to another object in memory. Nodes link to each other through these references, and you reach the list only through head (and tail). If you overwrite head without saving the rest, nothing references the nodes anymore and the garbage collector frees them, so the data is gone. Save a reference before you overwrite a pointer.

**What are the time complexities of the main operations on a singly linked list?**

- Before: Adding or removing at the head is O(1). Adding at the tail is O(1) if you keep a tail pointer. Removing the tail is O(n), because you must walk from the head to find the second-to-last node. Reading, searching, inserting or removing by index or value is O(n), since you have to traverse. Only the final relinking step is constant.
- After: Adding or removing at the head is O(1). Adding at the tail is O(1) if you keep a tail pointer. Removing the tail is O(n), because you must walk from the head to find the second-to-last node. Reading, searching, inserting or removing by index or value is O(n), since you have to traverse.

**How would you reverse a singly linked list?**

- Before: Walk the list with three references and flip each next pointer. let prev = null, current = head; while (current) { const next = current.next; current.next = prev; prev = current; current = next; } then head = prev. It runs in O(n) time and O(1) extra space. Save next before you overwrite current.next, or you lose the rest of the list. This is a very common interview question.
- After: Walk the list and flip each next pointer. let prev = null, current = head; while (current) { const next = current.next; current.next = prev; prev = current; current = next; } then head = prev. It's O(n) time and O(1) space. Save next first, or you lose the rest of the list.

**How would you detect a cycle in a linked list?**

- Before: Use two pointers, a slow one that moves one step and a fast one that moves two. If there's a cycle, the fast pointer eventually catches the slow one, so they meet. If fast reaches null, there's no cycle. It's O(n) time and O(1) space. The simpler alternative is a Set of visited nodes, which is also O(n) time but uses O(n) space. The same slow and fast pointers find the middle of a list.
- After: Use two pointers, a slow one that moves one step and a fast one that moves two. If there's a cycle, the fast pointer eventually catches the slow one, so they meet. If fast reaches null, there's no cycle. It's O(n) time and O(1) space. The simpler alternative is a Set of visited nodes, which is also O(n) time but uses O(n) space.

**Why is pop O(1) on a doubly linked list?**

- Before: The tail's prev pointer gives you the new tail directly, with no walk. Save the old tail, set tail = tail.prev, set tail.next = null, and clear the old tail's prev. If the list had one node, set head and tail to null. Forgetting to clear the old pointers is the usual bug, and it can leave nodes referenced when they should be freed.
- After: The tail's prev pointer gives you the new tail directly, with no walk. Save the old tail, set tail = tail.prev, set tail.next = null, and clear the old tail's prev. If the list had one node, set head and tail to null.

## Stacks and Queues (03-stacks-and-queues.md)

**What's the difference between a stack and a queue? Give a real use for each.**

- Before: A stack is last in, first out (LIFO): you add and remove at the same end, like a stack of plates. A queue is first in, first out (FIFO): you add at the back and remove from the front, like a line of people. Stacks power undo, the browser back button, and the call stack. Queues power task scheduling, print jobs and message processing. Breadth-first search uses a queue.
- After: A stack is last in, first out (LIFO), like a stack of plates. A queue is first in, first out (FIFO), like a line of people. Stacks power undo and the call stack. Queues power task scheduling and breadth-first search.

**What are the standard stack and queue operations and their costs?**

- Before: A stack has push (add to top), pop (remove from top) and peek (read the top). A queue has enqueue (add to back), dequeue (remove from front) and peek or front. Done right, all of these are O(1). Searching for an item in either is O(n), because neither is built for lookup. Stacks talk about a top, and queues about a first and last, instead of head and tail.
- After: A stack has push (add to top), pop (remove from top) and peek (read the top). A queue has enqueue (add to back), dequeue (remove from front) and peek or front. Done right, all of these are O(1). Searching for an item in either is O(n), because neither is built for lookup.

**How would you build a stack with a linked list, and which end should be the top?**

- Before: Make the head of the list the top. Push is adding at the head and pop is removing the head, and both are O(1). If you used the tail as the top, pop would be O(n) on a singly linked list because you'd walk to find the new tail. The class has a top pointer and a length instead of head and tail, and uses the same Node class as a linked list.
- After: Make the head of the list the top. Push is adding at the head and pop is removing the head, and both are O(1). If you used the tail as the top, pop would be O(n) on a singly linked list because you'd have to walk to find the new tail.

**Can you replace recursion with a stack?**

- Before: Yes. Recursion uses the call stack to remember where to continue, so you can do the same with your own array. Push the starting state, then loop: pop an item, process it, and push the work that comes next. Iterative depth-first search on a tree is a stack version of recursive DFS. It avoids stack overflow on very deep inputs, but the code is usually harder to read.
- After: Yes. Recursion uses the call stack to remember where to continue, so you can do the same with your own array. Push the starting state, then loop: pop an item, process it, and push the work that comes next. It avoids stack overflow on very deep inputs, but the code is usually harder to read.

## Hash Tables (04-hash-tables.md)

**What makes a good hash function, and how does one turn a key into an index?**

- Before: A hash function takes a key and returns a number, then you take it modulo the table size to get an index. It must be deterministic (same key, same result), fast, and spread keys evenly. A simple string version sums each character code times a prime and mods by the size: for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) % size. It is one-way, so you can't recover the key from the index.
- After: A hash function turns a key into a number, and you take it modulo the table size to get an index. It must give the same result for the same key, be fast, and spread keys evenly. It's one-way, so you can't get the key back from the index.

**Why is a hash table lookup O(1) on average but O(n) in the worst case?**

- Before: Hashing the key and jumping to that slot takes constant time, and if keys are spread evenly each slot holds only a few items. In the worst case, every key lands in the same slot, and then you search through all n items to find yours. A good hash function and a controlled load factor make the worst case very unlikely, so you quote O(1) average in interviews and mention the worst case if asked.
- After: Hashing the key and jumping to its slot is constant time, and with evenly spread keys each slot holds only a few items. In the worst case every key lands in the same slot and you search all n items. A good hash function makes that unlikely, so you quote O(1) on average.

**What is a collision, and why can't you avoid them?**

- Before: A collision is when two different keys hash to the same index. They're unavoidable because there are far more possible keys than slots, so by the pigeonhole principle some keys must share. A better hash function reduces them but can't eliminate them, so every hash table needs a collision strategy. The two common ones are separate chaining and open addressing.
- After: A collision is when two different keys hash to the same index. They're unavoidable because there are far more possible keys than slots. A better hash function reduces them but can't eliminate them, so every hash table needs a collision strategy. The two common ones are separate chaining and open addressing.

**How does separate chaining work?**

- Before: Each slot holds a small collection, usually a linked list or array, of all the key-value pairs that hash to that index. To set, hash the key, find the slot, and add the pair, or update it if the key already exists. To get, hash the key, then scan that slot's pairs and compare keys to find the right one. Deleting is just removing the pair from the list. It's simple, and the table keeps working even when it's quite full.
- After: Each slot holds a small list of the key-value pairs that hash to that index. To get a key, hash it, then scan that slot's list for a match. Setting and deleting work the same way. It's simple and keeps working even when the table is quite full.

**How does open addressing with linear probing work?**

- Before: Every pair is stored directly in the table array. If the target slot is taken, you check the next slot, then the next, wrapping around, until you find an empty one. A lookup follows the same path until it finds the key or an empty slot. Deleting needs a tombstone marker, so you don't break the probe path for other keys. Its weakness is clustering: runs of full slots grow and slow things down.
- After: Every pair is stored directly in the table array. If the target slot is taken, you check the next slot, then the next, until you find an empty one. Lookup follows the same path. Its weakness is clustering, where runs of full slots grow and slow things down.

**What are the trade-offs between separate chaining and open addressing?**

- Before: Chaining handles high load well, deletes easily, and degrades gradually, but it uses extra memory for the lists and pointer following. Open addressing stores everything in one array, which is more cache-friendly and uses less memory, but it slows down sharply when the table fills up and needs tombstones for deletes. Many textbook examples use chaining because it's easier to write and explain.
- After: Chaining handles a full table well and deletes easily, but uses extra memory for the lists. Open addressing keeps everything in one array, which is compact, but it slows down sharply when the table fills up. Textbooks often use chaining because it's easier to explain.

**What is the load factor, and why do hash tables resize?**

- Before: Load factor is the number of stored items divided by the number of slots. As it rises, collisions and chain lengths grow, and lookups slow down. When it passes a threshold (often around 0.7), the table allocates a bigger array and rehashes every key into it, because the index depends on the table size. That's O(n) once in a while, but it keeps operations O(1) amortized.
- After: Load factor is the number of stored items divided by the number of slots. As it rises, collisions grow and lookups slow down. Past a threshold (often around 0.7), the table allocates a bigger array and rehashes every key into it. That's O(n) occasionally, but operations stay O(1) amortized.

**Why do hash tables often use a prime number for the table size or multiplier?**

- Before: Keys often have patterns, like all being multiples of the same number. If the size shares factors with that pattern, many keys land in the same few slots. A prime size or multiplier breaks those patterns and spreads keys more evenly. It's a classic textbook technique. Real implementations sometimes use powers of two with stronger mixing instead, so say it reduces clustering, not that it's required.
- After: Keys often follow patterns, like all being multiples of the same number, and a table size that shares factors with that pattern sends many keys to the same few slots. A prime size or multiplier breaks those patterns and spreads keys more evenly. It's a classic textbook technique, so say it reduces clustering, not that it's required.

**How would you get all the keys of a hash table, and in what order do they come out?**

- Before: Loop over every slot and, for each, loop over the pairs in it (for chaining), collecting the keys. That's O(slots + items). The order depends on the hash values, so it generally looks random and isn't sorted. JavaScript's Map and objects keep insertion order as a language guarantee, but a hash table you write yourself doesn't unless you add that.
- After: Loop over every slot, and for each slot loop over its pairs, collecting the keys. The order depends on the hash values, so it looks random and isn't sorted. JavaScript's Map keeps insertion order, but a hash table you write yourself doesn't unless you add that.

**When would you use a hash table, and when would you pick something else?**

- Before: Use a hash table when you need fast lookup, insert and delete by key and don't care about order: counting, caching, lookups by id, spotting duplicates. Pick a balanced BST or a sorted array when you need sorted order, range queries, or the next larger or smaller key, since a hash table can't give those without sorting. Pick an array when keys are small integers, because the index itself is the key.
- After: Use a hash table when you need fast lookup, insert and delete by key and don't care about order: counting, caching, spotting duplicates. Pick a balanced BST or sorted array when you need sorted order or range queries.

## Recursion (05-recursion.md)

**What is recursion, and what two parts must every recursive function have?**

- Before: Recursion is a function that solves a problem by calling itself on a smaller version of the same problem. It needs a base case, the simplest input that returns an answer directly without calling itself, and a recursive case that calls itself with an input that moves closer to the base case. If either is missing or wrong, the function never stops and you get a stack overflow.
- After: Recursion is a function that solves a problem by calling itself on a smaller version of the same problem. It needs a base case, the simplest input that returns directly, and a recursive case that moves closer to the base case. Without a reachable base case you get a stack overflow.

**What does the call stack look like during recursion?**

- Before: Each call gets its own frame on the call stack with its own parameters and variables. Calls pile up as the function goes deeper, until the base case returns. Then frames are popped one at a time, each using the returned value to finish its own work. For factorial(4) the stack grows to four frames, so the depth is n and the space cost is O(n). The call stack itself is covered in the JavaScript subject.
- After: Each call gets its own frame on the call stack with its own parameters and variables. Calls pile up as the function goes deeper, until the base case returns. Then frames are popped one at a time, each using the returned value to finish its own work. For factorial(4) the stack grows to four frames, so the space cost is O(n).

**What happens if a recursive function has no base case, or never reaches it?**

- Before: It keeps calling itself and pushing frames until the engine runs out of stack space, and JavaScript throws RangeError: Maximum call stack size exceeded. Common causes are a missing base case, a base case that is never hit (for example checking n === 0 when n starts at a negative number), or passing the same argument to the recursive call instead of a smaller one.
- After: It keeps calling itself until the engine runs out of stack space, and JavaScript throws RangeError: Maximum call stack size exceeded. Common causes are a missing base case, or a recursive call that doesn't get closer to it, like passing the same argument again.

**How would you write a recursive function that searches nested data, like boxes inside boxes?**

- Before: Check each item: if it's the target, return it; if it's a container, call the function on its contents; otherwise move on. function find(box) { for (const item of box.items) { if (item === 'target') return item; if (Array.isArray(item)) { const found = find(item); if (found) return found; } } return null; } The base case is hitting the target or running out of items. Walking the DOM or nested folders works the same way.
- After: Check each item: if it's the target, return it; if it's a container, call the function on its contents. function find(box) { for (const item of box.items) { if (item === 'target') return item; if (Array.isArray(item)) { const found = find(item); if (found) return found; } } return null; } Walking the DOM or folders works the same way.

**Recursion or iteration: how do you choose?**

- Before: Use recursion when the problem has a naturally nested or self-similar shape, such as trees, nested objects, folders, and divide and conquer algorithms like merge sort. Use a loop when the task is a simple repeat, because loops use O(1) space, are usually faster, and can't overflow the stack. JavaScript engines don't reliably optimize tail calls, so deep recursion on large inputs can fail where a loop wouldn't.
- After: Use recursion when the problem is nested or self-similar, such as trees, folders, and merge sort. Use a loop for a simple repeat, because loops use O(1) space, are usually faster, and can't overflow the stack.

**What are the time and space complexity of a recursive function?**

- Before: Count how many calls happen and how much work each does. Space is the maximum depth of the call stack, plus anything allocated. Factorial makes n calls, so O(n) time and O(n) space. A function that halves its input each call, like recursive binary search, is O(log n) time and space. A function that makes two calls per level, like naive Fibonacci, is O(2^n) time.
- After: Count the calls and the work per call. Space is the maximum depth of the call stack. Factorial makes n calls, so it's O(n) time and O(n) space. Recursive binary search halves the input each call, so O(log n). Naive Fibonacci makes two calls per level, so O(2^n) time.

**Why is naive recursive Fibonacci slow, and how do you fix it?**

- Before: fib(n) = fib(n - 1) + fib(n - 2) recalculates the same values many times, and the number of calls roughly doubles with each level, which is O(2^n). Fix it by memoizing: store each result in an object or Map and return it if you've already computed it. Then each value is computed once, giving O(n) time and O(n) space. A loop with two variables does it in O(n) time and O(1) space.
- After: fib(n) = fib(n - 1) + fib(n - 2) recalculates the same values over and over, which is about O(2^n). Fix it with memoization: store each result in an object or Map and reuse it. Then each value is computed once, so O(n) time and O(n) space.

**How would you sum an array, or reverse a string, recursively?**

- Before: Sum: if the array is empty return 0, otherwise return arr[0] + sum(arr.slice(1)). Reverse: if the string is empty return '', otherwise return reverse(str.slice(1)) + str[0]. Both have a clear base case and shrink the input by one each call. slice copies, so these are O(n²) in practice, which is fine to say out loud. A loop or reduce is the better choice in real code.
- After: Sum: if the array is empty return 0, otherwise return arr[0] + sum(arr.slice(1)). Reverse: if the string is empty return '', otherwise return reverse(str.slice(1)) + str[0]. Each call shrinks the input by one. slice copies, so these are O(n²), and a loop is better in real code.

## Trees and Binary Search Trees (06-trees-and-binary-search-trees.md)

**What is a tree, and what are the common terms for its parts?**

- Before: A tree is a set of nodes connected by edges, with one top node called the root and no cycles. A node directly below another is its child, and the node above is its parent. Children of the same parent are siblings. A node with no children is a leaf. Each node except the root has exactly one parent. Height is the number of edges on the longest path from the root down to a leaf.
- After: A tree is a set of nodes connected by edges, with one top node called the root and no cycles. A node below another is its child, and the one above is its parent. A node with no children is a leaf. Height is the number of edges on the longest path from the root to a leaf.

**What's the difference between a tree and a graph?**

- Before: A tree is a special kind of graph: connected, with no cycles, one root, and exactly one path between any two nodes. A general graph can have cycles, disconnected parts, and directed or weighted edges. The DOM and folder structures are trees. Maps, social networks and web links are graphs. A linked list is also a degenerate tree where every node has one child.
- After: A tree is a special kind of graph: connected, with no cycles, one root, and exactly one path between any two nodes. A general graph can have cycles, disconnected parts, and directed or weighted edges. The DOM and folder structures are trees. Maps, social networks and web links are graphs.

**What's the difference between a binary tree and a binary search tree?**

- Before: In a binary tree, each node has at most two children, called left and right, with no rule about the values. A binary search tree (BST) adds an ordering rule: for every node, everything in its left subtree is smaller and everything in its right subtree is larger. That rule is what lets you search by repeatedly choosing left or right and ignoring half the tree.
- After: A binary tree has at most two children per node, called left and right, with no rule about values. A binary search tree (BST) adds an ordering rule: everything in a node's left subtree is smaller and everything in its right subtree is larger. That lets you search by choosing left or right and ignoring half the tree.

**What are full, perfect and complete binary trees?**

- Before: A full binary tree has nodes with either two children or none. A perfect binary tree has every level completely filled, so all leaves are on the same level. A complete binary tree fills every level except possibly the last, and the last level fills from left to right with no gaps. A perfect tree with h levels has 2^h - 1 nodes. Heaps are complete trees.
- After: A full binary tree has nodes with either two children or none. A perfect tree has every level completely filled. A complete tree fills every level except possibly the last, which fills from left to right. Heaps are complete trees.

**How would you represent a BST node and tree in JavaScript?**

- Before: A node holds a value, a left pointer and a right pointer, both null at first: class Node { constructor(value) { this.value = value; this.left = null; this.right = null; } }. The tree class holds a root pointer, which is null for an empty tree. Like head in a linked list, root is the only way to reach the nodes, so if you lose it the tree is garbage collected.
- After: A node holds a value and left and right pointers, both null at first: class Node { constructor(value) { this.value = value; this.left = null; this.right = null; } }. The tree class holds a root pointer, which is null for an empty tree.

**How do you insert a value into a BST?**

- Before: Start at the root and compare. If the value is smaller, go left; if larger, go right. When you reach an empty spot, put the new node there. Iteratively: let cur = this.root; while (true) { if (value < cur.value) { if (!cur.left) { cur.left = node; return; } cur = cur.left; } else { if (!cur.right) { cur.right = node; return; } cur = cur.right; } }. If the tree is empty, the new node becomes the root. It's O(log n) for a balanced tree.
- After: Start at the root and compare: go left if the value is smaller, right if it's larger. When you reach an empty spot, put the new node there. If the tree is empty, the new node becomes the root. It's O(log n) for a balanced tree.

**How do you keep a BST balanced?**

- Before: You use a self-balancing tree, such as an AVL tree or a red-black tree. After inserts and deletes they rotate nodes to keep the height near log n, which guarantees O(log n) operations. You're rarely asked to code one in a first-job interview. You should be able to say why balance matters and that databases and standard libraries use balanced trees or B-trees.
- After: Use a self-balancing tree, such as an AVL or red-black tree. They rotate nodes after inserts and deletes to keep the height near log n, which guarantees O(log n) operations. You rarely code one in a first interview, but say why balance matters.

**How do you find the minimum and maximum value in a BST?**

- Before: The minimum is the leftmost node: keep going left until there's no left child. The maximum is the rightmost node. Iteratively: while (node.left) node = node.left. Recursively: function min(node) { return node.left ? min(node.left) : node.value; }. Both take O(h) time. The minimum of a subtree is also what you need when deleting a node with two children.
- After: The minimum is the leftmost node: keep going left until there's no left child. The maximum is the rightmost node. Iteratively: while (node.left) node = node.left. Both take O(h) time, where h is the tree's height.

**How do you delete a node from a BST?**

- Before: First find the node, then handle three cases. A leaf is simply removed. A node with one child is replaced by that child. A node with two children is replaced by its in-order successor, the minimum value of its right subtree: copy that value into the node, then delete the minimum from the right subtree. That keeps the BST rule. The recursive version returns the updated subtree root from each call, so parents relink automatically.
- After: First find the node, then handle three cases. A leaf is simply removed. A node with one child is replaced by that child. A node with two children is replaced by its in-order successor, the minimum value of its right subtree: copy that value into the node, then delete the minimum from the right subtree. That keeps the BST rule.

**Should you write BST insert and search recursively or iteratively?**

- Before: Both are correct. Recursion is shorter: insert(node, value) returns a new node when node is null, otherwise sets node.left or node.right to the result of the recursive call and returns node. Iteration uses O(1) extra space, while recursion uses O(h) for the call stack, which is O(n) in a degenerate tree. Mention both, and use recursion for delete and the tree problems, where it's much clearer.
- After: Both are correct. Recursion is shorter and much clearer for delete and other tree problems. Iteration uses O(1) extra space, while recursion uses O(h) for the call stack, which is O(n) in a degenerate tree. Mention both and say which you'd pick.

## Tree Traversal and Tree Problems (07-tree-traversal-and-problems.md)

**How do you traverse a tree with DFS and BFS, for example the DOM or nested folders?**

- Before: DOM nodes and nested folders are trees. Depth-first search goes as deep as possible down one branch before backtracking, usually with recursion: function dfs(node, visit) { visit(node); for (const child of node.children) dfs(child, visit); }. Breadth-first search visits every node at one depth before going deeper, using a queue: push the root, then repeatedly take the first node, visit it and push its children. BFS finds the shallowest match first.
- After: Depth-first search goes as deep as possible down one branch before backtracking, usually with recursion: function dfs(node, visit) { visit(node); for (const child of node.children) dfs(child, visit); }. Breadth-first search visits every node at one depth before going deeper, using a queue.

**When would you pick BFS, and when DFS?**

- Before: Pick BFS when you care about levels or the shortest path in terms of edges, such as the closest match or printing a tree level by level. Pick DFS when you need to explore every path, reach leaves, or check a property of whole subtrees, and it's easier to write recursively. Both visit every node, so both are O(n) time. BFS memory grows with the widest level, DFS with the height.
- After: Pick BFS for levels or the shortest path in edges, such as the closest match. Pick DFS to explore every path or check whole subtrees, and it's easier to write recursively. Both are O(n) time.

**How do you implement breadth-first traversal of a binary tree?**

- Before: Use a queue for nodes and an array for results. Start with the root in the queue. While the queue isn't empty, take the first node, push its value to the results, and add its left and right children if they exist. Return the results. The queue holds whole nodes, since you need their children, while the results hold only values. It's O(n) time, and the queue can reach O(n) space on a wide tree.
- After: Use a queue and a results array. Start with the root in the queue. While the queue isn't empty, take the first node, push its value to the results, and add its left and right children if they exist. It's O(n) time, and the queue can reach O(n) space on a wide tree.

**What are preorder, inorder and postorder traversal?**

- Before: They're the three depth-first orders, defined by when you visit the node relative to its children. Preorder is node, left, right. Inorder is left, node, right. Postorder is left, right, node. Preorder is useful for copying a tree, inorder reads a BST in sorted order, and postorder suits tasks where children must be handled first, like deleting a tree or computing subtree sizes.
- After: They're the three depth-first orders, based on when you visit the node. Preorder is node, left, right. Inorder is left, node, right. Postorder is left, right, node. Inorder reads a BST in sorted order.

**How would you write the three DFS traversals recursively?**

- Before: They differ only in where the visit happens. function walk(node, out) { if (!node) return; /* preorder: out.push(node.value) */ walk(node.left, out); /* inorder: out.push(node.value) */ walk(node.right, out); /* postorder: out.push(node.value) */ } You use one of the three push lines. The base case is a null node, and the function is O(n) time with O(h) stack space.
- After: They differ only in where the visit happens. function walk(node, out) { if (!node) return; /* preorder: out.push(node.value) */ walk(node.left, out); /* inorder: out.push(node.value) */ walk(node.right, out); /* postorder: out.push(node.value) */ } You use one of the three push lines. It's O(n) time.

**What are the time and space complexity of tree traversals?**

- Before: Every traversal visits each node once, so time is O(n). Space depends on the method. DFS uses stack space proportional to the height, O(h), which is O(log n) for a balanced tree and O(n) for a skewed one. BFS holds one level in its queue, so it needs O(w) space where w is the widest level, which can be about n/2 in a complete tree.
- After: Every traversal visits each node once, so time is O(n). DFS uses stack space for the height, O(h): that's O(log n) for a balanced tree and O(n) for a skewed one. BFS holds a whole level in its queue, so it needs O(w) space where w is the widest level, up to about n/2.

**How do you invert (mirror) a binary tree?**

- Before: Swap the left and right children of every node. Recursively: function invert(node) { if (!node) return null; const left = invert(node.left); const right = invert(node.right); node.left = right; node.right = left; return node; } The base case is a null node. It visits every node once, so it's O(n) time and O(h) space. It's a famously simple problem that tests whether recursion on trees feels natural.
- After: Swap the left and right children of every node: function invert(node) { if (!node) return null; const left = invert(node.left); const right = invert(node.right); node.left = right; node.right = left; return node; } It visits every node once, so O(n) time and O(h) space.

**How do you validate that a binary tree is a BST?**

- Before: Checking only each node against its direct children is wrong, because a deep node can break the rule against an ancestor. Pass down a valid range instead: function valid(node, min = -Infinity, max = Infinity) { if (!node) return true; if (node.value <= min || node.value >= max) return false; return valid(node.left, min, node.value) && valid(node.right, node.value, max); } Alternatively, do an inorder traversal and check the values are strictly increasing. Both are O(n).
- After: Checking only each node against its children is wrong, because a deeper node can break the rule against an ancestor. Pass down a valid range instead: function valid(node, min = -Infinity, max = Infinity) { if (!node) return true; if (node.value <= min || node.value >= max) return false; return valid(node.left, min, node.value) && valid(node.right, node.value, max); } It's O(n).

**How would you check whether a value exists in a binary tree that is not a BST?**

- Before: Without the ordering rule you can't skip any side, so you search the whole tree with DFS or BFS: function has(node, target) { if (!node) return false; return node.value === target || has(node.left, target) || has(node.right, target); } It's O(n) time. If the tree were a BST you would go only one way at each node and get O(h). Spotting which case you have is part of the answer.
- After: Without the ordering rule you can't skip a side, so search the whole tree: function has(node, target) { if (!node) return false; return node.value === target || has(node.left, target) || has(node.right, target); } It's O(n). In a BST you'd go one way and get O(h).

## Heaps and Priority Queues (08-heaps-and-priority-queues.md)

**What is a heap, and how is it different from the heap in memory?**

- Before: The data structure called a heap is a complete binary tree that keeps one ordering rule. In a max heap, every parent is greater than or equal to its children, so the largest value is at the root. In a min heap, every parent is less than or equal to its children, so the smallest is at the root. It has nothing to do with heap memory, which is the area where objects are allocated. Duplicates are allowed.
- After: A heap is a complete binary tree with one ordering rule. In a max heap, every parent is greater than or equal to its children, so the largest value is at the root. In a min heap, the smallest is at the root. It's unrelated to heap memory, which is the area where objects are allocated.

**What's the difference between a heap and a binary search tree?**

- Before: A BST orders everything: left is smaller and right is larger, so you can search and read items in sorted order. A heap orders only parent against child, so siblings and whole rows have no relationship. That makes a heap weaker for searching (O(n)) but better at one job: getting the min or max in O(1). Heaps are always complete trees, so they stay balanced without any extra work.
- After: A BST orders everything: left is smaller and right is larger, so you can search and read in sorted order. A heap only orders a parent against its children. That makes searching O(n), but getting the min or max is O(1).

**Why are heaps stored in arrays, and how do you find a node's children and parent?**

- Before: Because a heap is a complete tree with no gaps, its levels can be written left to right into an array with no wasted space and no pointers. With a 0-based array, the node at index i has children at 2i + 1 and 2i + 2, and its parent is at Math.floor((i - 1) / 2). Many tutorials leave index 0 empty and use 2i, 2i + 1 and Math.floor(i / 2) instead. Know which one you're using.
- After: Because a heap is a complete tree with no gaps, its levels can be written left to right into an array with no wasted space and no pointers. With a 0-based array, the node at index i has children at 2i + 1 and 2i + 2, and its parent is at Math.floor((i - 1) / 2).

**How does removing the top of a heap work?**

- Before: Save the root to return it. Move the last item in the array to the root, and shorten the array. Then sink it down: compare it with its larger child (in a max heap) and swap if the child is greater, repeating until it's larger than both children or has none. This restores the heap order in O(log n). Handle the empty and single-item cases first, because there is nothing to move.
- After: Save the root to return it. Move the last item in the array to the root. Then sink it down: swap it with its larger child (in a max heap) until it's larger than both children or has none. That's O(log n).

**What are the time complexities of heap operations?**

- Before: Peeking at the min or max is O(1), because it's the root. Insert and remove-top are O(log n), because they move along one path of the tree's height. Searching for an arbitrary value is O(n), since there's no ordering between branches. Building a heap from n items can be done in O(n) with the heapify method, instead of n separate inserts at O(n log n).
- After: Peeking at the min or max is O(1), because it's the root. Insert and remove-top are O(log n), because they follow one path of the tree's height. Searching for an arbitrary value is O(n).

## Graphs (09-graphs.md)

**What is a graph, and what are its basic terms?**

- Before: A graph is a set of vertices (also called nodes) connected by edges. Edges can be undirected (a two-way link, like friends on a social network) or directed (one-way, like following someone). They can also carry weights, such as a distance or cost. A vertex can have any number of edges. Maps, social networks, web links and dependency lists are all graphs.
- After: A graph is a set of vertices (nodes) connected by edges. Edges can be undirected (two-way, like friends) or directed (one-way, like following someone), and can carry weights such as distance. Maps, social networks and web links are graphs.

**How do trees, linked lists and BSTs relate to graphs?**

- Before: A graph is the general idea, and the others are restricted versions of it. A tree is a connected graph with no cycles. A BST is a tree where each node has at most two children and a value ordering. A singly linked list is a directed graph that is a single path. A circular linked list contains a cycle, so it isn't a tree.
- After: A graph is the general idea, and the others are restricted versions of it. A tree is a connected graph with no cycles. A BST is a tree where each node has at most two children and a value ordering. A singly linked list is a directed graph that is a single path.

**What are a cycle, a DAG and a connected graph?**

- Before: A cycle is a path that leads back to where it started. A DAG is a directed acyclic graph, such as course prerequisites or build dependencies, and it can be ordered with a topological sort. A graph is connected if every vertex can reach every other. If not, it has several connected components. Tracking cycles matters because a traversal can loop forever on them.
- After: A cycle is a path that leads back to where it started. A DAG is a directed acyclic graph, like course prerequisites. A graph is connected if every vertex can reach every other. Cycles matter because a traversal can loop forever on them.

**When would you use an adjacency list instead of a matrix?**

- Before: Use a list for sparse graphs, where there are far fewer edges than possible, which is most real graphs. It takes O(V + E) space. A matrix takes O(V²) space no matter how few edges exist, but it checks whether an edge exists in O(1) and suits dense graphs. In interviews, default to an adjacency list unless the problem is dense or you need constant-time edge checks.
- After: Use a list for sparse graphs, with far fewer edges than possible, which is most real graphs. It takes O(V + E) space. A matrix takes O(V²) space but checks for an edge in O(1) and suits dense graphs. Default to a list in interviews.

**What does each operation cost in an adjacency list versus an adjacency matrix?**

- Before: Adding an edge: O(1) in both. Checking whether an edge exists: O(degree) in a list, O(1) in a matrix. Removing an edge: O(degree) in a list, since you scan that vertex's neighbors, and O(1) in a matrix. Adding a vertex: O(1) in a list, O(V²) in a matrix because you rebuild it bigger. Removing a vertex: O(V + E) in a list, O(V²) in a matrix.
- After: Adding an edge is O(1) in both. Checking whether an edge exists is O(degree) in a list but O(1) in a matrix. Removing an edge is the same: O(degree) in a list, O(1) in a matrix. Adding a vertex is O(1) in a list and removing one takes O(V + E), while in a matrix both mean rebuilding it, O(V²).

**How would you build an undirected graph with an adjacency list in JavaScript?**

- Before: Use a Map from vertex to a Set of neighbors. addVertex(v): if the map has no v, set it to new Set(). addEdge(a, b): add both vertices if missing, then adjacency.get(a).add(b) and adjacency.get(b).add(a). removeEdge(a, b): delete each from the other's set. removeVertex(v): for each neighbor, delete v from its set, then delete v from the map. A Set gives O(1) edge checks and no duplicate edges.
- After: Use a Map from each vertex to a Set of its neighbors. addEdge(a, b) adds both vertices if missing, then adds b to a's set and a to b's set. removeEdge deletes each from the other's set. A Set gives O(1) edge checks and no duplicate edges.

**How do you do a breadth-first search on a graph?**

- Before: Use a queue and a visited set. Add the start vertex to both. While the queue isn't empty, take the first vertex, process it, and for each neighbor not in visited, mark it and enqueue it. It runs in O(V + E). Because it explores in rings around the start, the first time BFS reaches a vertex is by a path with the fewest edges, so it finds shortest paths in unweighted graphs.
- After: Use a queue and a visited set. Add the start vertex to both. While the queue isn't empty, take the first vertex and enqueue each unvisited neighbor, marking it visited. It's O(V + E). It reaches each vertex by the fewest edges, so it finds shortest paths in unweighted graphs.

**How do you do a depth-first search on a graph?**

- Before: Mark the current vertex as visited, process it, then recursively visit every neighbor that isn't visited yet: function dfs(v, graph, seen = new Set()) { seen.add(v); for (const n of graph.get(v)) { if (!seen.has(n)) dfs(n, graph, seen); } return seen; } It's O(V + E). Use an explicit stack instead of recursion if the graph is deep. DFS suits tasks like finding connected components, detecting cycles, and exploring all paths.
- After: Mark the current vertex as visited, process it, then recursively visit every neighbor that isn't visited yet: function dfs(v, graph, seen = new Set()) { seen.add(v); for (const n of graph.get(v)) { if (!seen.has(n)) dfs(n, graph, seen); } return seen; } It's O(V + E). DFS suits finding connected components, detecting cycles, and exploring all paths.

**How do you find the shortest path between two vertices?**

- Before: In an unweighted graph, use BFS from the start and stop when you reach the target. Record each vertex's parent to rebuild the path. In a weighted graph, BFS doesn't work, because the fewest edges isn't the lowest cost. Use Dijkstra's algorithm, which always expands the cheapest known vertex using a priority queue (a heap). For a first job, name Dijkstra and explain the idea.
- After: In an unweighted graph, use BFS from the start and stop at the target, recording each vertex's parent to rebuild the path. In a weighted graph, BFS doesn't work, so use Dijkstra's algorithm, which uses a priority queue to always expand the cheapest vertex.

## Sorting and Searching (10-sorting-and-searching.md)

**How does bubble sort work, and what are its costs?**

- Before: It repeatedly walks the array, comparing neighbors and swapping them if they're out of order. Each pass bubbles the largest remaining value to the end, so later passes are shorter. If a full pass makes no swaps, the array is sorted and you can stop early. It's O(n²) average and worst, O(n) best on already sorted data with the early exit, O(1) extra space, and stable. It's mostly taught, not used.
- After: It repeatedly walks the array, swapping neighbors that are out of order, so the largest remaining value bubbles to the end. If a pass makes no swaps, you can stop. It's O(n²), O(n) best case with the early exit, and O(1) space. It's mostly taught, not used.

**How does insertion sort work, and when is it a good choice?**

- Before: Start with the second item and take each value in turn, shifting larger values on its left one place to the right until you find where it belongs, like sorting cards in your hand. It's O(n²) on average and worst case, but O(n) when the data is already or nearly sorted, uses O(1) space, and is stable. That makes it a good choice for small or nearly sorted data, and some library sorts use it for small chunks.
- After: Take each value from the second item on and shift larger values on its left one place right until it fits, like sorting cards in your hand. It's O(n²) in general but O(n) on nearly sorted data, with O(1) space. It's good for small or nearly sorted data.

**What is divide and conquer?**

- Before: It's a strategy that splits a problem into smaller subproblems of the same kind, solves each (usually recursively), then combines the answers. Merge sort splits the array in half, sorts each half, and merges the sorted halves. Quicksort partitions around a pivot and sorts each side. Binary search splits the search range in half and keeps only one half. Splitting by half gives the log n factor in the cost.
- After: It splits a problem into smaller subproblems of the same kind, solves each, then combines the answers. Merge sort splits the array in half and merges the sorted halves. Binary search keeps only one half each step. Halving gives the log n factor.

**How does merge sort work?**

- Before: It splits the array in half until each piece has one item, which is already sorted (the base case). Then it merges pairs of sorted pieces into bigger sorted pieces. function mergeSort(a) { if (a.length <= 1) return a; const mid = Math.floor(a.length / 2); return merge(mergeSort(a.slice(0, mid)), mergeSort(a.slice(mid))); } It's O(n log n) in every case and stable, but needs O(n) extra space.
- After: It splits the array in half until each piece has one item, which is already sorted. Then it merges pairs of sorted pieces into bigger ones. function mergeSort(a) { if (a.length <= 1) return a; const mid = Math.floor(a.length / 2); return merge(mergeSort(a.slice(0, mid)), mergeSort(a.slice(mid))); } It's O(n log n) in every case but needs O(n) extra space.

**How does the merge step work?**

- Before: It takes two already sorted arrays and builds one sorted array. Keep an index in each array, compare the two current items, push the smaller to the result and advance that index. When one array runs out, append the rest of the other. function merge(a, b) { const out = []; let i = 0, j = 0; while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]); return out.concat(a.slice(i), b.slice(j)); } It's O(a + b). Using <= keeps the sort stable.
- After: Take two sorted arrays and build one. Keep an index in each, compare the current items, push the smaller to the result and advance that index. When one runs out, append the rest of the other. function merge(a, b) { const out = []; let i = 0, j = 0; while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]); return out.concat(a.slice(i), b.slice(j)); } It's O(a + b).

**How does quicksort work, and what are its complexities?**

- Before: Pick a pivot, partition the array so smaller items go before it and larger ones after it, which places the pivot in its final position, then recursively sort both sides. Average time is O(n log n). The worst case is O(n²), which happens when the pivot is always the smallest or largest, such as picking the first item of a sorted array. It sorts in place, but the recursion uses O(log n) stack space on average.
- After: Pick a pivot, move smaller items before it and larger ones after it, then recursively sort both sides. Average time is O(n log n). The worst case is O(n²), when the pivot is always the smallest or largest, like the first item of a sorted array. It sorts in place.

**How do you avoid quicksort's worst case?**

- Before: Choose the pivot better. Pick a random item, or the median of the first, middle and last items, instead of always the first or last. That makes a lopsided split on every level extremely unlikely, even on sorted input. You can also recurse into the smaller side first so the stack depth stays O(log n). Say that the worst case depends on the pivot, not the data being hard.
- After: Choose the pivot better. Pick a random item, or the median of the first, middle and last items, instead of always the first or last. That makes a lopsided split on every level extremely unlikely, even on sorted input. The worst case depends on the pivot, not on the data being hard.

**Merge sort or quicksort: which would you choose?**

- Before: Merge sort guarantees O(n log n), is stable, and works well for linked lists and for data too big for memory, but uses O(n) extra space. Quicksort is usually faster in practice for arrays because it sorts in place with good cache behavior, but it has an O(n²) worst case and isn't stable. If the array is small or nearly sorted, insertion sort can beat both.
- After: Merge sort guarantees O(n log n) and is stable, but uses O(n) extra space. Quicksort is usually faster in practice because it sorts in place, but it has an O(n²) worst case. For small or nearly sorted data, insertion sort can beat both.

**What does it mean for a sort to be stable?**

- Before: A stable sort keeps items that compare as equal in their original relative order. It matters when you sort records by more than one field: sort by name, then stably by city, and the people in each city stay in name order. Merge sort and insertion sort are stable; quicksort and selection sort usually aren't. JavaScript's Array sort has been required to be stable since ES2019.
- After: A stable sort keeps items that compare as equal in their original relative order. It matters when you sort records by more than one field: sort by name, then stably by city, and the people in each city stay in name order. Merge sort and insertion sort are stable; quicksort and selection sort usually aren't. JavaScript's built-in sort is stable.

**How does binary search work, and what must be true about the data?**

- Before: The data must be sorted. Compare the target with the middle item: if equal, you're done; if the target is smaller, search the left half; otherwise search the right half. Each step halves the range, so it's O(log n), compared with O(n) for linear search. Loop version: let lo = 0, hi = a.length - 1; while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; if (a[mid] < t) lo = mid + 1; else hi = mid - 1; } return -1.
- After: The data must be sorted. Compare the target with the middle item: if equal, you're done; if smaller, search the left half; otherwise the right half. Each step halves the range, so it's O(log n). let lo = 0, hi = a.length - 1; while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; if (a[mid] < t) lo = mid + 1; else hi = mid - 1; } return -1.

**What are the common mistakes in writing binary search?**

- Before: Off-by-one errors. Use lo <= hi so a one-item range is still checked. Move to mid + 1 or mid - 1, not mid, or the loop can run forever. Compute mid as Math.floor((lo + hi) / 2), or lo + Math.floor((hi - lo) / 2) in languages with integer overflow. And remember it only works on sorted data. Walk through a tiny example, such as an empty array and a one-element array, before you say you're done.
- After: Off-by-one errors. Use lo <= hi so a one-item range is still checked. Move to mid + 1 or mid - 1, not mid, or the loop can run forever. Compute mid as Math.floor((lo + hi) / 2). And remember it only works on sorted data. Walk through an empty array and a one-element array before you say you're done.

**How would you write binary search recursively, and how does it compare with the loop?**

- Before: Pass the range as arguments: function search(a, t, lo = 0, hi = a.length - 1) { if (lo > hi) return -1; const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; return a[mid] < t ? search(a, t, mid + 1, hi) : search(a, t, lo, mid - 1); } The base cases are an empty range and a match. Time is O(log n) either way. The recursive version uses O(log n) stack space and the loop uses O(1), so the loop is usually preferred.
- After: Pass the range as arguments: function search(a, t, lo = 0, hi = a.length - 1) { if (lo > hi) return -1; const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; return a[mid] < t ? search(a, t, mid + 1, hi) : search(a, t, lo, mid - 1); } Time is O(log n) either way, but the loop uses O(1) space, so it's usually preferred.

## Solving Coding Interview Problems (11-solving-coding-interview-problems.md)

**How do you approach a coding problem in an interview?**

- Before: Talk through it in steps. Restate the problem and ask clarifying questions about inputs, empty cases and size. Work one or two examples by hand. Describe a simple brute-force solution first and state its complexity. Then look for a better approach, usually by using a better data structure or avoiding repeated work. Code it cleanly, test it by hand with a normal case and an edge case, and finish by stating the time and space complexity.
- After: Talk through it in steps. Restate the problem and ask clarifying questions about inputs and empty cases. Work an example by hand. Describe a simple brute-force solution and state its complexity. Then look for a better approach, usually a better data structure or avoiding repeated work. Code it cleanly, test it with a normal case and an edge case, and finish by stating the time and space complexity.

**Why start with a brute-force solution?**

- Before: It proves you understand the problem and gives you a working baseline, even if it's slow. Interviewers prefer a correct slow answer that you improve over silence while you hunt for the perfect one. Saying "this is O(n²) because of the nested loop; the repeated work is the inner search, so a hash map could fix it" shows exactly the reasoning they want to hear.
- After: It proves you understand the problem and gives you a working baseline. Interviewers prefer a correct slow answer you improve over silence. Say what's slow, like "this is O(n²) because of the nested loop, so a hash map could fix it."

**What should you do when you're stuck in an interview?**

- Before: Keep talking. Say what you've tried and where it breaks. Go back to a tiny example and do it by hand, then notice what steps you took, because that is often the algorithm. Ask what the brute force repeats and whether a Map, Set, sorting or two pointers would remove that. If it's still not working, ask the interviewer for a hint. Asking calmly is normal and is not a failure.
- After: Keep talking. Say what you've tried and where it breaks. Go back to a tiny example and do it by hand, because your steps are often the algorithm. If it's still not working, ask for a hint. That's normal and not a failure.

**How does frequency counting with a Map or object work, and how would you check whether two strings are anagrams?**

- Before: Count how many times each item appears, in a single pass, then compare the counts. For anagrams, return false if the lengths differ, then count characters of the first string with counts[ch] = (counts[ch] || 0) + 1, subtract for the second, and check that no count goes below zero. It's O(n) time and O(k) space, where k is the number of distinct characters. Sorting both strings is simpler but O(n log n).
- After: Count how many times each item appears in one pass, then compare counts. For anagrams, return false if the lengths differ, then count the first string's characters with counts[ch] = (counts[ch] || 0) + 1, subtract for the second, and check no count goes below zero. It's O(n). Sorting both strings is simpler but O(n log n).

**When do you use two pointers, and how would you check whether a string is a palindrome?**

- Before: Use two pointers when the data is a sorted array or a string and you can work from both ends or move two indexes at different speeds. For a palindrome, start one pointer at each end, compare the characters, and move them toward each other; any mismatch means it's not a palindrome. It's O(n) time and O(1) space, where reversing the string and comparing would use O(n) space. Decide how to handle case and punctuation.
- After: Use two pointers on a sorted array or a string when you can work from both ends. For a palindrome, put one pointer at each end, compare the characters, and move inward. Any mismatch means it isn't one. It's O(n) time and O(1) space.

**How would you find a pair in a sorted array that adds up to a target?**

- Before: Put one pointer at the start and one at the end. Add the two values. If the sum equals the target, you're done. If it's too small, move the left pointer right to increase the sum; if too big, move the right pointer left. Each step discards one possibility, so it's O(n) time and O(1) space. It depends on the array being sorted, which is why it beats the Map solution on space.
- After: Put one pointer at the start and one at the end and add the values. If the sum is too small, move the left pointer right. If too big, move the right pointer left. It's O(n) time and O(1) space, which beats the Map solution on space.

**What is the sliding window technique, and how would you find the maximum sum of k consecutive items?**

- Before: A sliding window keeps a running value for a contiguous range, and updates it as the range moves instead of recalculating it. For the max sum: add the first k items, then for each next index add the new item and subtract the one that left the window, tracking the largest sum seen. function maxSum(a, k) { let sum = 0; for (let i = 0; i < k; i++) sum += a[i]; let best = sum; for (let i = k; i < a.length; i++) { sum += a[i] - a[i - k]; best = Math.max(best, sum); } return best; } It's O(n) instead of O(n * k).
- After: A sliding window keeps a running value for a range and updates it as the range moves, instead of recalculating. For the max sum of k items: function maxSum(a, k) { let sum = 0; for (let i = 0; i < k; i++) sum += a[i]; let best = sum; for (let i = k; i < a.length; i++) { sum += a[i] - a[i - k]; best = Math.max(best, sum); } return best; } It's O(n) instead of O(n * k).

**How would you find the length of the longest substring without repeating characters?**

- Before: Use a window with a Set (or a Map of last-seen indexes). Move the right end forward one character at a time. If the character is already in the window, shrink from the left, removing characters from the Set until the duplicate is gone, then add the new character. Track the largest window size. Each character enters and leaves the window at most once, so it's O(n) time and O(k) space.
- After: Use a window with a Set. Move the right end forward. If the character is already in the window, remove characters from the left until the duplicate is gone, then add the new one. Track the largest window. Each character enters and leaves once, so it's O(n).

**When would you use a Set in a coding problem?**

- Before: Use a Set when you only need to know whether you've seen a value, in O(1) average, and don't need a count or an index. It fits checking for duplicates (a Set smaller than the array means duplicates exist), finding values in common between two arrays, detecting a cycle by tracking visited nodes, and keeping a sliding window of unique characters. It replaces includes() inside a loop, which is O(n²) overall.
- After: Use a Set when you only need to know whether you've seen a value, in O(1) average. It fits checking for duplicates, finding common values in two arrays, and tracking visited nodes. It replaces includes() inside a loop, which is O(n²).

**Should you solve a problem recursively or with a loop?**

- Before: Choose the loop for simple repetition and when depth could be large, because it's faster, uses O(1) space and can't overflow the stack. Choose recursion when the data is nested or the problem splits into smaller copies of itself, such as trees, nested folders, backtracking and merge sort. Whichever you pick, say its space cost. You can always convert one into the other using an explicit stack.
- After: Choose a loop for simple repetition, because it's faster and uses O(1) space. Choose recursion when the data is nested or splits into smaller copies of itself, like trees and merge sort. Whichever you pick, say its space cost.

