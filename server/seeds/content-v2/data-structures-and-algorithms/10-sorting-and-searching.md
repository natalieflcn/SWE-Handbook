# Set: Sorting and Searching
Description: Bubble, selection, insertion, merge and quick sort with their costs and trade-offs, plus linear and binary search and the divide and conquer idea behind them.

Q: How does bubble sort work, and what are its costs?
A: It repeatedly walks the array, swapping neighbors that are out of order, so the largest remaining value bubbles to the end. If a pass makes no swaps, you can stop. It's O(n²), O(n) best case with the early exit, and O(1) space. It's mostly taught, not used.

Q: How does selection sort work, and what are its costs?
A: Each pass scans the unsorted part to find the smallest value, then swaps it into the next position of the sorted part. After pass i, the first i items are final. It's O(n²) in every case, even on sorted input, because it always scans for the minimum. It uses O(1) space and makes few swaps, but the common implementation isn't stable.

Q: How does insertion sort work, and when is it a good choice?
A: Take each value from the second item on and shift larger values on its left one place right until it fits, like sorting cards in your hand. It's O(n²) in general but O(n) on nearly sorted data, with O(1) space. It's good for small or nearly sorted data.

Q: How do bubble, selection and insertion sort compare?
A: All three are O(n²) average and worst case, and all sort in place with O(1) space. Insertion sort and bubble sort (with early exit) are O(n) best case on sorted input; selection sort is always O(n²). Insertion sort usually performs best of the three in practice. None is used for large data, where O(n log n) algorithms win.

Q: What is divide and conquer?
A: It splits a problem into smaller subproblems of the same kind, solves each, then combines the answers. Merge sort splits the array in half and merges the sorted halves. Binary search keeps only one half each step. Halving gives the log n factor.

Q: How does merge sort work?
A: It splits the array in half until each piece has one item, which is already sorted. Then it merges pairs of sorted pieces into bigger ones. function mergeSort(a) { if (a.length <= 1) return a; const mid = Math.floor(a.length / 2); return merge(mergeSort(a.slice(0, mid)), mergeSort(a.slice(mid))); } It's O(n log n) in every case but needs O(n) extra space.

Q: How does the merge step work?
A: Take two sorted arrays and build one. Keep an index in each, compare the current items, push the smaller to the result and advance that index. When one runs out, append the rest of the other. function merge(a, b) { const out = []; let i = 0, j = 0; while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]); return out.concat(a.slice(i), b.slice(j)); } It's O(a + b).

Q: How does quicksort work, and what are its complexities?
A: Pick a pivot, move smaller items before it and larger ones after it, then recursively sort both sides. Average time is O(n log n). The worst case is O(n²), when the pivot is always the smallest or largest, like the first item of a sorted array. It sorts in place.

Q: How do you avoid quicksort's worst case?
A: Choose the pivot better. Pick a random item, or the median of the first, middle and last items, instead of always the first or last. That makes a lopsided split on every level extremely unlikely, even on sorted input. The worst case depends on the pivot, not on the data being hard.

Q: Merge sort or quicksort: which would you choose?
A: Merge sort guarantees O(n log n) and is stable, but uses O(n) extra space. Quicksort is usually faster in practice because it sorts in place, but it has an O(n²) worst case. For small or nearly sorted data, insertion sort can beat both.

Q: What does it mean for a sort to be stable?
A: A stable sort keeps items that compare as equal in their original relative order. It matters when you sort records by more than one field: sort by name, then stably by city, and the people in each city stay in name order. Merge sort and insertion sort are stable; quicksort and selection sort usually aren't. JavaScript's built-in sort is stable.

Q: What's the best time complexity a comparison-based sort can achieve?
A: O(n log n). Any algorithm that sorts only by comparing items needs about n log n comparisons in the worst case, so merge sort and quicksort are as good as general sorting gets. Sorts like counting sort can beat it when the values are small integers in a known range, because they don't compare items. In practice you'd call the built-in sort.

Q: How does binary search work, and what must be true about the data?
A: The data must be sorted. Compare the target with the middle item: if equal, you're done; if smaller, search the left half; otherwise the right half. Each step halves the range, so it's O(log n). let lo = 0, hi = a.length - 1; while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; if (a[mid] < t) lo = mid + 1; else hi = mid - 1; } return -1.

Q: What are the common mistakes in writing binary search?
A: Off-by-one errors. Use lo <= hi so a one-item range is still checked. Move to mid + 1 or mid - 1, not mid, or the loop can run forever. Compute mid as Math.floor((lo + hi) / 2). And remember it only works on sorted data. Walk through an empty array and a one-element array before you say you're done.

Q: How would you write binary search recursively, and how does it compare with the loop?
A: Pass the range as arguments: function search(a, t, lo = 0, hi = a.length - 1) { if (lo > hi) return -1; const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; return a[mid] < t ? search(a, t, mid + 1, hi) : search(a, t, lo, mid - 1); } Time is O(log n) either way, but the loop uses O(1) space, so it's usually preferred.

Q: When is linear search better than binary search?
A: When the data is unsorted, small, or searched only once. Binary search needs sorted data, and sorting first costs O(n log n), which is more than one linear O(n) scan. If you'll search the same data many times, sorting once and then using binary search pays off. If you need many lookups by key, a hash table or Set is often better still.
