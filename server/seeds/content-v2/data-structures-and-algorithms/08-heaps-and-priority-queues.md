# Set: Heaps and Priority Queues
Description: The heap data structure at a conceptual level: min and max heaps, array storage, insert and remove, priority queues, and top-K problems.

Q: What is a heap, and how is it different from the heap in memory?
A: A heap is a complete binary tree with one ordering rule. In a max heap, every parent is greater than or equal to its children, so the largest value is at the root. In a min heap, the smallest is at the root. It's unrelated to heap memory, which is the area where objects are allocated.

Q: What's the difference between a heap and a binary search tree?
A: A BST orders everything: left is smaller and right is larger, so you can search and read in sorted order. A heap only orders a parent against its children. That makes searching O(n), but getting the min or max is O(1).

Q: Why are heaps stored in arrays, and how do you find a node's children and parent?
A: Because a heap is a complete tree with no gaps, its levels can be written left to right into an array with no wasted space and no pointers. With a 0-based array, the node at index i has children at 2i + 1 and 2i + 2, and its parent is at Math.floor((i - 1) / 2).

Q: How does inserting into a heap work?
A: Add the new value at the end of the array, which is the next free spot in the bottom row, so the tree stays complete. Then bubble it up: while it has a parent and it's greater than the parent (in a max heap), swap them. It stops at the root or when the parent is larger. The path is at most the tree's height, so insert is O(log n).

Q: How does removing the top of a heap work?
A: Save the root to return it. Move the last item in the array to the root. Then sink it down: swap it with its larger child (in a max heap) until it's larger than both children or has none. That's O(log n).

Q: What are the time complexities of heap operations?
A: Peeking at the min or max is O(1), because it's the root. Insert and remove-top are O(log n), because they follow one path of the tree's height. Searching for an arbitrary value is O(n).

Q: What is a priority queue, and why is a heap the usual way to build one?
A: A priority queue is a queue where the next item out is the one with the highest priority, not the oldest. Task schedulers and Dijkstra's shortest-path algorithm use them. A heap gives O(1) peek and O(log n) insert and remove. An unsorted array makes finding the top O(n). A sorted array makes inserting O(n). A heap balances both.

Q: How would you find the K largest items in a list?
A: Use a min heap of size k. Add each item, and when the heap has more than k items, remove the smallest. At the end the heap holds the k largest. Each step costs O(log k), so the total is O(n log k), better than sorting everything at O(n log n) when k is small. Simply sorting and taking the first k is a fine first answer for a screen.

Q: Does JavaScript have a built-in heap or priority queue?
A: No. You write one with an array, or sort when the data is small. In an interview, expect to implement a simple one: an array with swap, bubble up and sink down helpers. Many interviewers accept saying "assume I have a min heap with push and pop" for the main algorithm, then fill in the heap if asked.

Q: Where is the smallest value in a max heap?
A: It's somewhere among the leaves, but you can't tell which one without checking them all, so finding it is O(n). A heap only guarantees the order between a parent and its children, not between branches. This is why a heap is a poor choice if you need both the min and the max. For that you'd use a BST, or two heaps.
