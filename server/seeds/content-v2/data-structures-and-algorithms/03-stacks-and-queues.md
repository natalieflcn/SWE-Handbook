# Set: Stacks and Queues
Description: LIFO and FIFO structures, how to build them with arrays and linked lists in JavaScript, the array queue performance trap, and classic stack and queue interview problems.

Q: What's the difference between a stack and a queue? Give a real use for each.
A: A stack is last in, first out (LIFO), like a stack of plates. A queue is first in, first out (FIFO), like a line of people. Stacks power undo and the call stack. Queues power task scheduling and breadth-first search.

Q: What are the standard stack and queue operations and their costs?
A: A stack has push (add to top), pop (remove from top) and peek (read the top). A queue has enqueue (add to back), dequeue (remove from front) and peek or front. Done right, all of these are O(1). Searching for an item in either is O(n), because neither is built for lookup.

Q: How do you implement a stack in JavaScript?
A: Use an array. push adds to the end and pop removes from the end, and both are O(1). The end of the array is the top: const stack = []; stack.push(1); stack.push(2); stack.pop() returns 2, and stack[stack.length - 1] is peek. Don't use unshift and shift for a stack, because they work at the front and cost O(n).

Q: How would you build a stack with a linked list, and which end should be the top?
A: Make the head of the list the top. Push is adding at the head and pop is removing the head, and both are O(1). If you used the tail as the top, pop would be O(n) on a singly linked list because you'd have to walk to find the new tail.

Q: Why is an array a poor queue, and what's the fix?
A: Enqueue with push is O(1), but dequeue with shift removes the front item and re-indexes everything, so it is O(n). Using unshift for enqueue just moves the problem to the other end. Better options are a linked list queue or an array with a moving head index, which make both operations O(1).

Q: How do you build a queue with O(1) enqueue and dequeue?
A: Use a linked list with both a first and a last pointer. Enqueue adds a node after last. Dequeue removes the node at first. Both are O(1), since you touch only the ends and no one walks the list. Note the direction: add at the tail and remove at the head. If you did the reverse, removing the tail of a singly linked list would be O(n).

Q: What data structure would you use for undo and redo?
A: A stack. Each action is pushed onto an undo stack. Undo pops the latest action, reverses it, and pushes it onto a redo stack. Redo does the opposite, and any new action clears the redo stack. The most recent action is always the one you want to reverse first, which is exactly LIFO order.

Q: How would you check that brackets in a string are balanced, like "({[]})"?
A: Use a stack. Walk the string: push each opening bracket, and for each closing bracket pop the top and check that it matches. If the stack is empty on a closing bracket or the pair doesn't match, return false. At the end, the string is balanced only if the stack is empty. It runs in O(n) time and O(n) space. It's a very common first-job question.

Q: How would you implement a queue using two stacks?
A: Keep an input stack and an output stack. Enqueue pushes onto input. For dequeue, if output is empty, pop everything from input and push it onto output, which reverses the order, then pop from output. Each item moves at most twice, so dequeue is amortized O(1). It tests whether you understand that reversing a stack twice restores the original order.

Q: Can you replace recursion with a stack?
A: Yes. Recursion uses the call stack to remember where to continue, so you can do the same with your own array. Push the starting state, then loop: pop an item, process it, and push the work that comes next. It avoids stack overflow on very deep inputs, but the code is usually harder to read.

Q: How would you design a stack that returns its minimum value in O(1)?
A: Keep a second stack of minimums alongside the main one. On push, also push min(value, current minimum) onto the min stack. On pop, pop both. The top of the min stack is always the minimum of everything currently in the main stack. It uses O(n) extra space, and push, pop and getMin all stay O(1). Recomputing the minimum by scanning would cost O(n).

Q: What is a deque, and does JavaScript have one?
A: A deque (double-ended queue) allows adding and removing at both ends in O(1), so it works as both a stack and a queue. JavaScript has no built-in one. A plain array makes the front operations O(n). A doubly linked list gives O(1) at both ends, and that's the usual way to build one in an interview.
