# Set: Graphs
Description: Graph vocabulary, adjacency lists and matrices with their costs, and simple BFS and DFS traversal with a visited set, at a level suited to a first-job interview.

Q: What is a graph, and what are its basic terms?
A: A graph is a set of vertices (nodes) connected by edges. Edges can be undirected (two-way, like friends) or directed (one-way, like following someone), and can carry weights such as distance. Maps, social networks and web links are graphs.

Q: How do trees, linked lists and BSTs relate to graphs?
A: A graph is the general idea, and the others are restricted versions of it. A tree is a connected graph with no cycles. A BST is a tree where each node has at most two children and a value ordering. A singly linked list is a directed graph that is a single path.

Q: What are a cycle, a DAG and a connected graph?
A: A cycle is a path that leads back to where it started. A DAG is a directed acyclic graph, like course prerequisites. A graph is connected if every vertex can reach every other. Cycles matter because a traversal can loop forever on them.

Q: What are the two main ways to represent a graph?
A: An adjacency list maps each vertex to the list of vertices it connects to, such as { A: ['B', 'C'], B: ['A'], C: ['A'] }, using an object or Map. An adjacency matrix is a 2D array where matrix[i][j] is 1 (or the edge weight) if there's an edge from i to j, otherwise 0. An undirected graph gives a symmetric matrix. A directed graph usually doesn't.

Q: When would you use an adjacency list instead of a matrix?
A: Use a list for sparse graphs, with far fewer edges than possible, which is most real graphs. It takes O(V + E) space. A matrix takes O(V²) space but checks for an edge in O(1) and suits dense graphs. Default to a list in interviews.

Q: What does each operation cost in an adjacency list versus an adjacency matrix?
A: Adding an edge is O(1) in both. Checking whether an edge exists is O(degree) in a list but O(1) in a matrix. Removing an edge is the same: O(degree) in a list, O(1) in a matrix. Adding a vertex is O(1) in a list and removing one takes O(V + E), while in a matrix both mean rebuilding it, O(V²).

Q: How would you build an undirected graph with an adjacency list in JavaScript?
A: Use a Map from each vertex to a Set of its neighbors. addEdge(a, b) adds both vertices if missing, then adds b to a's set and a to b's set. removeEdge deletes each from the other's set. A Set gives O(1) edge checks and no duplicate edges.

Q: How do you do a breadth-first search on a graph?
A: Use a queue and a visited set. Add the start vertex to both. While the queue isn't empty, take the first vertex and enqueue each unvisited neighbor, marking it visited. It's O(V + E). It reaches each vertex by the fewest edges, so it finds shortest paths in unweighted graphs.

Q: How do you do a depth-first search on a graph?
A: Mark the current vertex as visited, process it, then recursively visit every neighbor that isn't visited yet: function dfs(v, graph, seen = new Set()) { seen.add(v); for (const n of graph.get(v)) { if (!seen.has(n)) dfs(n, graph, seen); } return seen; } It's O(V + E). DFS suits finding connected components, detecting cycles, and exploring all paths.

Q: Why does a graph traversal need a visited set when a tree traversal doesn't?
A: A tree has no cycles and exactly one path to each node, so a traversal can never reach the same node twice. A graph can have cycles or several paths to a vertex, so without a visited set the search revisits vertices and can loop forever. Marking vertices as visited when you first reach them keeps the traversal at O(V + E).

Q: How do you find the shortest path between two vertices?
A: In an unweighted graph, use BFS from the start and stop at the target, recording each vertex's parent to rebuild the path. In a weighted graph, BFS doesn't work, so use Dijkstra's algorithm, which uses a priority queue to always expand the cheapest vertex.
