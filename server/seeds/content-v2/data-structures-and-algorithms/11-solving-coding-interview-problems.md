# Set: Solving Coding Interview Problems
Description: How to approach a coding problem out loud, plus the patterns first-job interviews use most: frequency counting, two pointers, sliding window, Sets for seen values, and recursion versus loops.

Q: How do you approach a coding problem in an interview?
A: Talk through it in steps. Restate the problem and ask clarifying questions about inputs and empty cases. Work an example by hand. Describe a simple brute-force solution and state its complexity. Then look for a better approach, usually a better data structure or avoiding repeated work. Code it cleanly, test it with a normal case and an edge case, and finish by stating the time and space complexity.

Q: Why start with a brute-force solution?
A: It proves you understand the problem and gives you a working baseline. Interviewers prefer a correct slow answer you improve over silence. Say what's slow, like "this is O(n²) because of the nested loop, so a hash map could fix it."

Q: What should you do when you're stuck in an interview?
A: Keep talking. Say what you've tried and where it breaks. Go back to a tiny example and do it by hand, because your steps are often the algorithm. If it's still not working, ask for a hint. That's normal and not a failure.

Q: How do you test your solution before saying you're done?
A: Trace the code by hand with one normal input, writing the variable values at each step. Then try the edge cases: empty input, a single item, duplicates, negative numbers, all items equal, and the largest case. Check boundaries in loops for off-by-one mistakes. Finding your own bug before the interviewer does is a good sign, so do it out loud.

Q: How does frequency counting with a Map or object work, and how would you check whether two strings are anagrams?
A: Count how many times each item appears in one pass, then compare counts. For anagrams, return false if the lengths differ, then count the first string's characters with counts[ch] = (counts[ch] || 0) + 1, subtract for the second, and check no count goes below zero. It's O(n). Sorting both strings is simpler but O(n log n).

Q: How would you find the first non-repeating character in a string?
A: Make two passes. In the first, build a frequency map of every character. In the second, walk the string in order and return the first character whose count is 1, or null if none does. Both passes are O(n), so the total is O(n) time and O(k) space. The second pass over the string, not the map, guarantees you get the first one in original order.

Q: How would you solve two sum on an unsorted array?
A: Loop through once with a Map from value to index. For each number, compute need = target - num. If the map already has need, return both indices; otherwise store the number. It's O(n) time and O(n) space, replacing the O(n²) check of every pair. The key idea is that you look up what you need from the numbers you've already seen, in O(1) each.

Q: When do you use two pointers, and how would you check whether a string is a palindrome?
A: Use two pointers on a sorted array or a string when you can work from both ends. For a palindrome, put one pointer at each end, compare the characters, and move inward. Any mismatch means it isn't one. It's O(n) time and O(1) space.

Q: How would you find a pair in a sorted array that adds up to a target?
A: Put one pointer at the start and one at the end and add the values. If the sum is too small, move the left pointer right. If too big, move the right pointer left. It's O(n) time and O(1) space, which beats the Map solution on space.

Q: What is the sliding window technique, and how would you find the maximum sum of k consecutive items?
A: A sliding window keeps a running value for a range and updates it as the range moves, instead of recalculating. For the max sum of k items: function maxSum(a, k) { let sum = 0; for (let i = 0; i < k; i++) sum += a[i]; let best = sum; for (let i = k; i < a.length; i++) { sum += a[i] - a[i - k]; best = Math.max(best, sum); } return best; } It's O(n) instead of O(n * k).

Q: How would you find the length of the longest substring without repeating characters?
A: Use a window with a Set. Move the right end forward. If the character is already in the window, remove characters from the left until the duplicate is gone, then add the new one. Track the largest window. Each character enters and leaves once, so it's O(n).

Q: When would you use a Set in a coding problem?
A: Use a Set when you only need to know whether you've seen a value, in O(1) average. It fits checking for duplicates, finding common values in two arrays, and tracking visited nodes. It replaces includes() inside a loop, which is O(n²).

Q: Should you solve a problem recursively or with a loop?
A: Choose a loop for simple repetition, because it's faster and uses O(1) space. Choose recursion when the data is nested or splits into smaller copies of itself, like trees and merge sort. Whichever you pick, say its space cost.
