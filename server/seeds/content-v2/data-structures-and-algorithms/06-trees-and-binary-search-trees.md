# Set: Trees and Binary Search Trees
Description: Tree vocabulary, binary tree shapes, how a binary search tree stores and finds data, insert, search and delete in JavaScript, and why balance decides performance.

Q: What is a tree, and what are the common terms for its parts?
A: A tree is a set of nodes connected by edges, with one top node called the root and no cycles. A node below another is its child, and the one above is its parent. A node with no children is a leaf. Height is the number of edges on the longest path from the root to a leaf.

Q: What's the difference between a tree and a graph?
A: A tree is a special kind of graph: connected, with no cycles, one root, and exactly one path between any two nodes. A general graph can have cycles, disconnected parts, and directed or weighted edges. The DOM and folder structures are trees. Maps, social networks and web links are graphs.

Q: What's the difference between a binary tree and a binary search tree?
A: A binary tree has at most two children per node, called left and right, with no rule about values. A binary search tree (BST) adds an ordering rule: everything in a node's left subtree is smaller and everything in its right subtree is larger. That lets you search by choosing left or right and ignoring half the tree.

Q: What are full, perfect and complete binary trees?
A: A full binary tree has nodes with either two children or none. A perfect tree has every level completely filled. A complete tree fills every level except possibly the last, which fills from left to right. Heaps are complete trees.

Q: How would you represent a BST node and tree in JavaScript?
A: A node holds a value and left and right pointers, both null at first: class Node { constructor(value) { this.value = value; this.left = null; this.right = null; } }. The tree class holds a root pointer, which is null for an empty tree.

Q: How do you insert a value into a BST?
A: Start at the root and compare: go left if the value is smaller, right if it's larger. When you reach an empty spot, put the new node there. If the tree is empty, the new node becomes the root. It's O(log n) for a balanced tree.

Q: How do you search for a value in a BST?
A: Start at the root and compare. If it matches, return true. If the target is smaller, move to the left child; if larger, move to the right child. If you reach null, the value isn't in the tree. Each step discards a whole subtree, so searching a balanced tree takes O(log n), compared with O(n) for an unsorted array or a linked list.

Q: What is the time complexity of BST operations, and why can it be O(n)?
A: Search, insert and delete each take O(h), where h is the tree's height. In a balanced tree h is about log n, so they're O(log n). If you insert values in sorted order (1, 2, 3, 4...), every node goes to the right, and the tree turns into a linked list with height n, so the operations degrade to O(n). The shape of the tree decides the speed.

Q: How do you keep a BST balanced?
A: Use a self-balancing tree, such as an AVL or red-black tree. They rotate nodes after inserts and deletes to keep the height near log n, which guarantees O(log n) operations. You rarely code one in a first interview, but say why balance matters.

Q: How do BSTs handle duplicate values?
A: Most BSTs don't store duplicates: inserting an existing value does nothing, or returns the existing node. If you need duplicates, either store a count on the node and increment it, or follow a fixed rule, such as sending equal values to the right. Say which choice you make, because the delete and search logic must follow the same rule.

Q: How do you find the minimum and maximum value in a BST?
A: The minimum is the leftmost node: keep going left until there's no left child. The maximum is the rightmost node. Iteratively: while (node.left) node = node.left. Both take O(h) time, where h is the tree's height.

Q: How do you delete a node from a BST?
A: First find the node, then handle three cases. A leaf is simply removed. A node with one child is replaced by that child. A node with two children is replaced by its in-order successor, the minimum value of its right subtree: copy that value into the node, then delete the minimum from the right subtree. That keeps the BST rule.

Q: Should you write BST insert and search recursively or iteratively?
A: Both are correct. Recursion is shorter and much clearer for delete and other tree problems. Iteration uses O(1) extra space, while recursion uses O(h) for the call stack, which is O(n) in a degenerate tree. Mention both and say which you'd pick.

Q: How many nodes can a binary tree of height h hold, and what's the height of a balanced tree with n nodes?
A: A perfect binary tree with h levels holds 2^h - 1 nodes, so a balanced tree with n nodes has a height of about log2(n). That is where O(log n) comes from: a balanced tree with a million nodes is only about 20 levels deep. In the worst case, a degenerate tree with n nodes has height n.
