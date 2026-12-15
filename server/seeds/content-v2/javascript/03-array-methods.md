# Set: Array Methods
Description: The array methods interviewers expect you to know: adding and removing, slicing, iterating, transforming, searching, sorting and copying.

Q: What are the ways to create an array, and what's the catch with new Array?
A: The usual way is an array literal, [1, 2, 3]. You can also use new Array(), Array.of() or Array.from(). The catch is that new Array(3) with a single number creates an empty array of length 3, not [3], while Array.of(3) gives [3].

Q: How do you add and remove elements at the start and end of an array?
A: push adds to the end and pop removes from the end; unshift adds to the start and shift removes from the start. All four change the original array. push and unshift return the new length, while pop and shift return the removed element.

Q: What's the difference between slice and splice?
A: slice returns a new array containing part of the original and doesn't change the original. splice changes the original array in place: it removes, replaces or inserts elements and returns the removed ones. An easy way to remember it is that splice mutates and slice doesn't. Both accept negative indexes to count from the end.

Q: How does slice work with its arguments?
A: arr.slice(start, end) returns the elements from start up to but not including end, so [10, 20, 30, 40].slice(1, 3) is [20, 30]. Leaving out end goes to the end of the array, negative indexes count from the end, and slice() with no arguments makes a shallow copy.

Q: How do you use splice to remove or insert elements?
A: arr.splice(start, deleteCount, ...items) removes elements from start, inserts any items in their place and returns the removed ones. arr.splice(2, 1) removes the element at index 2, and arr.splice(2, 0, 'x') inserts 'x' at index 2 without removing anything.

Q: What does the at method do?
A: arr.at(i) returns the element at index i, like bracket notation, but it also accepts negative indexes: arr.at(-1) is the last element. That's cleaner than arr[arr.length - 1]. arr[-1] doesn't work that way; it just returns undefined.

Q: How do concat and join work?
A: concat merges arrays and returns a new array without changing the originals, so a.concat(b) is equivalent to [...a, ...b]. join combines an array's elements into a string, separated by the argument you pass, so ['a', 'b'].join('-') gives 'a-b'. The default separator is a comma.

Q: What's the difference between forEach and a for...of loop?
A: Both visit every element, but forEach calls a callback for each one. Because it's a callback, you can't break or continue, and await inside it doesn't pause the loop. for...of is a plain loop, so it supports break, continue and await. I use forEach for simple side effects and for...of when I need control.

Q: What's the difference between forEach and map?
A: forEach runs a function for each element and returns undefined; it's for side effects like logging. map returns a new array of the results, the same length as the original. If you're building a new array, use map.

Q: Explain map, filter and reduce.
A: All three return a new result without changing the original array. map transforms each element and returns a new array of the same length. filter returns a new array with only the elements for which the callback returns true. reduce combines all the elements into a single value, like a sum.

Q: How does reduce work, and what is the initial value for?
A: arr.reduce((acc, cur) => ..., initialValue) calls the callback for each element, and what it returns becomes the accumulator for the next call; the final accumulator is the result. For a sum: arr.reduce((acc, cur) => acc + cur, 0). Always pass the initial value, because without it reduce throws on an empty array.

Q: What can reduce be used for besides summing numbers?
A: Anything that turns an array into a single value of any type: a maximum, counts of occurrences in an object, items grouped by a property, or a lookup object built from a list of records. When a more specific method exists, like Math.max(...arr), I use that for readability.

Q: What's the difference between find, findIndex, findLast and filter?
A: find returns the first element that matches a condition, or undefined if none does. findIndex returns that element's index, or -1. findLast and findLastIndex search from the end. filter returns an array of every match. When you expect one result, like a user by id, find is clearer and stops at the first match.

Q: What's the difference between includes, some and every?
A: includes checks whether an array contains a specific value, so it works for primitives but can't find an object by its properties. some takes a callback and returns true if at least one element passes it, and every returns true only if all elements pass. Both stop as soon as the answer is known.

Q: What do flat and flatMap do?
A: flat flattens nested arrays one level by default, or deeper with a depth argument like flat(2). flatMap maps each element and then flattens the result one level, in a single step. It's useful when each element maps to an array, like accounts.flatMap(acc => acc.transactions).

Q: Why does [10, 1, 2].sort() give [1, 10, 2], and how do you sort numbers correctly?
A: By default, sort converts the elements to strings and compares them as text, so '10' comes before '2'. To sort numbers, pass a compare function: (a, b) => a - b for ascending and (a, b) => b - a for descending. Also, sort mutates the original array; toSorted returns a sorted copy.

Q: How do you sort an array of objects by a property?
A: Pass a compare function that compares that property: users.sort((a, b) => a.age - b.age) for numbers, or users.sort((a, b) => a.name.localeCompare(b.name)) for strings. Use toSorted instead if the original array shouldn't change, for example when it's React state.

Q: Which array methods mutate the original array, and why does it matter?
A: push, pop, shift, unshift, splice, sort, reverse and fill mutate. map, filter, slice, concat and the newer toSorted, toReversed, toSpliced and with return new arrays. It matters in React, where state has to be updated with a new array rather than a mutated one for the change to be detected.

Q: How do you sort, reverse or change one element without mutating the original array?
A: ES2023 added non-mutating versions: toSorted, toReversed and toSpliced return a changed copy, and arr.with(index, value) returns a copy with one element replaced. Before these existed, the usual pattern was to copy first, like [...arr].sort() or arr.slice().reverse(). These are the standard way to update arrays in React state.

Q: How do you make a shallow copy of an array?
A: Use spread syntax, [...arr], arr.slice() or Array.from(arr). All three create a new array, but it's shallow: nested objects and arrays are still shared with the original, so changing one of them changes both. For a deep copy, use structuredClone(arr).

Q: What does Array.from do?
A: Array.from creates a real array from anything iterable or array-like, such as a NodeList, a Set, a Map or a string, which gives you access to array methods like map and filter. It takes an optional mapping function as a second argument, so Array.from({ length: 5 }, (_, i) => i + 1) creates [1, 2, 3, 4, 5].

Q: What does fill do?
A: arr.fill(value) sets every element to a value and mutates the array, like new Array(5).fill(0). The gotcha is that filling with an object puts the same object reference in every slot, so use Array.from with a function to create separate objects.

Q: How do you group array elements, for example deposits versus withdrawals?
A: Object.groupBy(array, callback) calls the callback for each element and uses its return value as the group key. Object.groupBy(movements, m => m > 0 ? 'deposits' : 'withdrawals') returns an object with a deposits array and a withdrawals array. Map.groupBy does the same but returns a Map.

Q: What is method chaining with arrays, and what should you watch out for?
A: Because map, filter and similar methods return new arrays, you can chain them: arr.filter(...).map(...).reduce(...). It's readable, but each step loops over the array again, so long chains on very large arrays can be slow. Avoid chaining methods that mutate, like sort.

Q: How do you check whether a value is an array?
A: Array.isArray(value). typeof returns 'object' for arrays, so it can't tell an array from a plain object.
