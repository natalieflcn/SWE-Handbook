# Set: Linked Lists
Description: Arrays versus linked lists, how singly and doubly linked lists work in JavaScript, their operation costs, and classic interview tasks such as reversing a list and detecting a cycle.

Q: What's the difference between an array and a linked list, and when would you choose each?
A: An array keeps items in one block with indices, so reading by index is O(1), but inserting near the front or middle is O(n) because items shift. A linked list is nodes pointing to the next one, so finding an item is O(n), but inserting or removing at the head is O(1). Default to arrays.

Q: What does a singly linked list node look like, and how do you build the list in JavaScript?
A: A node holds a value and a next pointer, which is null on the last node: class Node { constructor(value) { this.value = value; this.next = null; } }. The list keeps a head, usually a tail, and a length. An empty list has head and tail set to null.

Q: What is a pointer (reference) in a linked list, and what happens if you lose the head?
A: A pointer is a reference to another object in memory. Nodes link to each other through these references, and you reach the list only through head (and tail). If you overwrite head without saving the rest, nothing references the nodes anymore and the garbage collector frees them, so the data is gone. Save a reference before you overwrite a pointer.

Q: What are the time complexities of the main operations on a singly linked list?
A: Adding or removing at the head is O(1). Adding at the tail is O(1) if you keep a tail pointer. Removing the tail is O(n), because you must walk from the head to find the second-to-last node. Reading, searching, inserting or removing by index or value is O(n), since you have to traverse.

Q: How do you add a node to the end of a singly linked list?
A: Create the node. If the list is empty, point both head and tail at it. Otherwise set tail.next to the new node, then move tail to it, and increase length. With a tail pointer this is O(1). Without one, you walk from the head to the last node, which is O(n). The empty-list case is the one people forget.

Q: How do you add or remove a node at the front of a singly linked list?
A: To add, set newNode.next = head, then head = newNode, and if the list was empty also set tail. To remove, save the current head, set head = head.next, clear the old node's next, and set tail to null if the list became empty. Both are O(1), which is why a linked list works well as a stack.

Q: Why is removing the last node of a singly linked list O(n)?
A: Each node only points forward, so from the tail you can't reach the node before it. To remove the tail you must start at the head and walk until current.next is the tail, set that node's next to null, and move tail back to it. That walk is O(n). A doubly linked list removes this problem.

Q: How do you get, insert or remove a node at a given index?
A: Walk from the head index steps to reach the node. For get, return it. To insert at index i, get the node at i - 1, set newNode.next = prev.next, then prev.next = newNode. To remove, set prev.next = prev.next.next. All three are O(n) because of the walk. Handle index 0 and index equal to length as special cases: they're just unshift and push.

Q: How would you reverse a singly linked list?
A: Walk the list and flip each next pointer. let prev = null, current = head; while (current) { const next = current.next; current.next = prev; prev = current; current = next; } then head = prev. It's O(n) time and O(1) space. Save next first, or you lose the rest of the list.

Q: How would you detect a cycle in a linked list?
A: Use two pointers, a slow one that moves one step and a fast one that moves two. If there's a cycle, the fast pointer eventually catches the slow one, so they meet. If fast reaches null, there's no cycle. It's O(n) time and O(1) space. The simpler alternative is a Set of visited nodes, which is also O(n) time but uses O(n) space.

Q: How is a doubly linked list different from a singly linked list?
A: Each node has both a next and a prev pointer, so you can move in both directions. That costs extra memory per node and means you must update two pointers on every insert or remove. In return, removing the tail becomes O(1), and you can start a search from whichever end is closer to the index.

Q: Why is pop O(1) on a doubly linked list?
A: The tail's prev pointer gives you the new tail directly, with no walk. Save the old tail, set tail = tail.prev, set tail.next = null, and clear the old tail's prev. If the list had one node, set head and tail to null.

Q: What changes when you push or unshift on a doubly linked list?
A: You set both directions. For push: newNode.prev = tail, tail.next = newNode, then tail = newNode. For unshift: newNode.next = head, head.prev = newNode, then head = newNode. In an empty list, head and tail both become the new node and both its pointers stay null. If you update only one direction, traversal in the other direction breaks.

Q: How do you remove a node from the middle of a doubly linked list?
A: Find the node, then connect its neighbors to each other: node.prev.next = node.next and node.next.prev = node.prev. Then clear the node's own pointers. If the node is the head or tail, update head or tail instead, because one neighbor is null. Finding the node is O(n), but if you already hold a reference to it, the removal is O(1).
