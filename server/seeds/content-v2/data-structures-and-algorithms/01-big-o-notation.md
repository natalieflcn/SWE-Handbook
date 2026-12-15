# Set: Big O Notation
Description: How to measure and compare the cost of code: time and space complexity, the common growth rates, simplifying rules, and the cost of everyday array operations.

Q: What is Big O notation, and why do engineers care about it?
A: Big O describes how an algorithm's running time or memory use grows as the input grows. It counts steps, not seconds, so you can compare solutions without caring about hardware. For example, O(n) grows in a straight line, while O(n²) grows much faster.

Q: What's the difference between time complexity and space complexity?
A: Time complexity is how the number of operations grows with the input size. Space complexity is how much extra memory the algorithm needs as the input grows. Space usually counts only the extra memory you allocate, not the input itself. Often you can trade one for the other: a lookup object makes a search faster but costs O(n) extra memory.

Q: Is Big O the same as worst case?
A: Not exactly. Big O is an upper bound on how fast the cost grows, while best, average and worst case describe which input you analyze. Linear search is O(1) in its best case (the item is first) and O(n) in its worst case. In interviews, "Big O" usually means the worst case unless you say otherwise.

Q: What does it mean to drop constants and non-dominant terms?
A: You keep only the term that grows fastest, because it dominates for large inputs. O(2n) becomes O(n), and O(n² + n) becomes O(n²). A loop that runs through an array twice is still O(n). Constants matter for real speed, but Big O is about how the cost scales, not the exact count.

Q: What does O(1), constant time, mean? Give examples.
A: The cost doesn't change as the input grows. Reading arr[5], pushing onto the end of an array, and looking up a key in an object or Map are O(1) on average. It doesn't mean fast in absolute terms, only that doubling the input doesn't add work. It's the best complexity you can have.

Q: What does O(n) mean, and what does the code usually look like?
A: The work grows in proportion to the input. A single loop over an array is the classic case: for (const x of arr) { ... } does n steps for n items. Searching an unsorted array by value, summing a list, and finding the max are all O(n), because you must look at every item at least once.

Q: What is O(n²)? Does it grow exponentially?
A: O(n²) is quadratic time, usually a loop inside a loop over the same input, like comparing every pair of items. It grows fast, but it isn't exponential. Exponential, like O(2^n), puts the input in the exponent and is far worse. With n = 1,000, O(n²) is a million steps.

Q: What is O(log n), and why is it so efficient?
A: O(log n) means each step cuts the remaining work down, usually in half, so doubling the input adds only one more step. Binary search on a sorted array is the standard example: 1,000 items take about 10 steps and a million take about 20. Whenever a loop halves its range, like while (n > 1) { n = Math.floor(n / 2) }, think log n.

Q: What is O(n log n), and where do you see it?
A: It is what you get when you do O(log n) work for each of n items, or split a problem in halves and do O(n) work at each level. Efficient general-purpose sorts such as merge sort, and average-case quicksort, run in O(n log n). It's slower than O(n) but much faster than O(n²), and it's the best a comparison-based sort can do.

Q: How do O(1), O(log n), O(n), O(n log n) and O(n²) compare for n = 100 and n = 1,000?
A: For n = 100: O(1) is 1 step, O(log n) about 7, O(n) 100, O(n log n) about 700, O(n²) 10,000. For n = 1,000: 1, about 10, 1,000, about 10,000, and 1,000,000. The order from best to worst is O(1), O(log n), O(n), O(n log n), O(n²). The gap widens fast, which is why the choice of algorithm matters more as data grows.

Q: If one loop runs over array a and another over array b, is the cost O(n)?
A: If the loops run one after the other, the cost is O(a + b), and if one is nested inside the other it's O(a * b). You can't collapse these to O(n) or O(n²) because a and b are different inputs that can vary independently. Only when both are the same size can you say O(n) or O(n²).

Q: How do you work out the Big O of a function?
A: Count how the work scales with the input. Sequential loops add, nested loops multiply, and a loop that halves its range is log n. Then drop constants and keep the biggest term. Watch for includes() or indexOf() inside a loop, which makes it O(n²).

Q: How do you work out the space complexity of a function?
A: Count the extra memory that grows with the input. A few variables are O(1). A new array or object that holds up to n items is O(n). Recursion also uses memory, because each pending call sits on the call stack, so a recursive function that goes n levels deep uses O(n) space even if it allocates nothing else.

Q: What's the time and space trade-off? Give an example.
A: You can often make code faster by using more memory. Checking whether any two numbers in an array add up to a target by comparing every pair is O(n²) time and O(1) space. Storing the numbers you've seen in a Set or Map makes it O(n) time but O(n) space. In interviews, state the trade-off out loud and say which one you picked and why.

Q: Why are push and pop O(1) on a JavaScript array, but shift and unshift O(n)?
A: push and pop touch only the end, so no other item moves. shift and unshift change the front, so every other item has to move by one position. splice in the middle is O(n) for the same reason. That's why an array is a poor queue at large sizes.

Q: What does amortized O(1) mean?
A: A single operation can occasionally be expensive, but the average cost over many operations is constant. Pushing onto a dynamic array is the usual example: most pushes are O(1), and only when the array is full does it grow and copy everything, which is O(n). That's rare, so the average cost per push is still O(1).
