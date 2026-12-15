# Set: Tree Traversal and Tree Problems
Description: Depth-first and breadth-first traversal of trees, the three DFS orders, and the classic tree interview problems: max depth, invert a tree, and validate a BST.

Q: How do you traverse a tree with DFS and BFS, for example the DOM or nested folders?
A: Depth-first search goes as deep as possible down one branch before backtracking, usually with recursion: function dfs(node, visit) { visit(node); for (const child of node.children) dfs(child, visit); }. Breadth-first search visits every node at one depth before going deeper, using a queue.

Q: When would you pick BFS, and when DFS?
A: Pick BFS for levels or the shortest path in edges, such as the closest match. Pick DFS to explore every path or check whole subtrees, and it's easier to write recursively. Both are O(n) time.

Q: How do you implement breadth-first traversal of a binary tree?
A: Use a queue and a results array. Start with the root in the queue. While the queue isn't empty, take the first node, push its value to the results, and add its left and right children if they exist. It's O(n) time, and the queue can reach O(n) space on a wide tree.

Q: What are preorder, inorder and postorder traversal?
A: They're the three depth-first orders, based on when you visit the node. Preorder is node, left, right. Inorder is left, node, right. Postorder is left, right, node. Inorder reads a BST in sorted order.

Q: How would you write the three DFS traversals recursively?
A: They differ only in where the visit happens. function walk(node, out) { if (!node) return; /* preorder: out.push(node.value) */ walk(node.left, out); /* inorder: out.push(node.value) */ walk(node.right, out); /* postorder: out.push(node.value) */ } You use one of the three push lines. It's O(n) time.

Q: Why does an inorder traversal of a BST give sorted values?
A: Inorder visits the left subtree, then the node, then the right subtree. In a BST, everything on the left is smaller and everything on the right is larger, and the same holds in every subtree. So the values come out from smallest to largest. This is the basis for validating a BST and for getting sorted data out of one in O(n).

Q: How would you do depth-first traversal without recursion?
A: Use your own stack in place of the call stack. Push the root. While the stack isn't empty, pop a node, visit it, then push its right child and then its left child, so the left is processed first. That gives preorder. It's the same as BFS with a stack instead of a queue. It's useful for very deep trees where recursion could overflow.

Q: What are the time and space complexity of tree traversals?
A: Every traversal visits each node once, so time is O(n). DFS uses stack space for the height, O(h): that's O(log n) for a balanced tree and O(n) for a skewed one. BFS holds a whole level in its queue, so it needs O(w) space where w is the widest level, up to about n/2.

Q: How do you find the maximum depth of a binary tree?
A: Use recursion. An empty tree has depth 0. Otherwise the depth is 1 plus the larger of the left and right depths: function maxDepth(node) { if (!node) return 0; return 1 + Math.max(maxDepth(node.left), maxDepth(node.right)); } It visits each node once, so it's O(n) time and O(h) space. You can also do it with BFS by counting levels.

Q: How do you invert (mirror) a binary tree?
A: Swap the left and right children of every node: function invert(node) { if (!node) return null; const left = invert(node.left); const right = invert(node.right); node.left = right; node.right = left; return node; } It visits every node once, so O(n) time and O(h) space.

Q: How do you validate that a binary tree is a BST?
A: Checking only each node against its children is wrong, because a deeper node can break the rule against an ancestor. Pass down a valid range instead: function valid(node, min = -Infinity, max = Infinity) { if (!node) return true; if (node.value <= min || node.value >= max) return false; return valid(node.left, min, node.value) && valid(node.right, node.value, max); } It's O(n).

Q: How would you return the values of a binary tree level by level?
A: Use BFS, and at the start of each round record the queue's current length. Process exactly that many nodes, collecting their values into one array for the level and adding their children to the queue, then push the level array into the result. The result looks like [[1], [2, 3], [4, 5]]. It's O(n) time. It's a common follow-up to plain BFS.

Q: How would you check whether a value exists in a binary tree that is not a BST?
A: Without the ordering rule you can't skip a side, so search the whole tree: function has(node, target) { if (!node) return false; return node.value === target || has(node.left, target) || has(node.right, target); } It's O(n). In a BST you'd go one way and get O(h).
