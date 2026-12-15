# Set: Recursion
Description: Base case and recursive case, how recursion unfolds on the call stack, common mistakes, the cost of recursive solutions, and when to choose recursion or a loop.

Q: What is recursion, and what two parts must every recursive function have?
A: Recursion is a function that solves a problem by calling itself on a smaller version of the same problem. It needs a base case, the simplest input that returns directly, and a recursive case that moves closer to the base case. Without a reachable base case you get a stack overflow.

Q: Can you walk through a recursive factorial?
A: function factorial(n) { if (n <= 1) return 1; return n * factorial(n - 1); }. The base case is n <= 1. For 4, the calls go factorial(4) = 4 * factorial(3), then 3 * factorial(2), then 2 * factorial(1), which returns 1. Then the results come back up: 2, 6, 24. Each call waits for the one below it, so the multiplication happens on the way back.

Q: What does the call stack look like during recursion?
A: Each call gets its own frame on the call stack with its own parameters and variables. Calls pile up as the function goes deeper, until the base case returns. Then frames are popped one at a time, each using the returned value to finish its own work. For factorial(4) the stack grows to four frames, so the space cost is O(n).

Q: What happens if a recursive function has no base case, or never reaches it?
A: It keeps calling itself until the engine runs out of stack space, and JavaScript throws RangeError: Maximum call stack size exceeded. Common causes are a missing base case, or a recursive call that doesn't get closer to it, like passing the same argument again.

Q: What's a common bug with return statements in recursion?
A: Forgetting to return the recursive call. In return n * factorial(n - 1) the return makes the result flow back up. If you write factorial(n - 1) without return, or call it and drop the result, the function returns undefined and the answer is lost. Also make sure every path, including the base case, returns a value.

Q: How would you write a recursive function that searches nested data, like boxes inside boxes?
A: Check each item: if it's the target, return it; if it's a container, call the function on its contents. function find(box) { for (const item of box.items) { if (item === 'target') return item; if (Array.isArray(item)) { const found = find(item); if (found) return found; } } return null; } Walking the DOM or folders works the same way.

Q: How do you approach writing a recursive function?
A: First, decide what the simplest input is and what it returns: that's the base case. Next, assume the function already works for a smaller input. Then work out how to use that result to solve the current one, and make sure each call moves toward the base case. Writing the base case first, and tracing a tiny input by hand, avoids most mistakes.

Q: Recursion or iteration: how do you choose?
A: Use recursion when the problem is nested or self-similar, such as trees, folders, and merge sort. Use a loop for a simple repeat, because loops use O(1) space, are usually faster, and can't overflow the stack.

Q: What are the time and space complexity of a recursive function?
A: Count the calls and the work per call. Space is the maximum depth of the call stack. Factorial makes n calls, so it's O(n) time and O(n) space. Recursive binary search halves the input each call, so O(log n). Naive Fibonacci makes two calls per level, so O(2^n) time.

Q: Why is naive recursive Fibonacci slow, and how do you fix it?
A: fib(n) = fib(n - 1) + fib(n - 2) recalculates the same values over and over, which is about O(2^n). Fix it with memoization: store each result in an object or Map and reuse it. Then each value is computed once, so O(n) time and O(n) space.

Q: How would you sum an array, or reverse a string, recursively?
A: Sum: if the array is empty return 0, otherwise return arr[0] + sum(arr.slice(1)). Reverse: if the string is empty return '', otherwise return reverse(str.slice(1)) + str[0]. Each call shrinks the input by one. slice copies, so these are O(n²), and a loop is better in real code.

Q: Where do you see recursion in everyday code?
A: Anywhere the data nests inside itself: walking the DOM tree, traversing a folder structure, flattening nested arrays, deep copying or comparing nested objects, and rendering a comment thread whose replies have replies. It's also the basis of tree traversals and divide and conquer sorts like merge sort and quicksort.
