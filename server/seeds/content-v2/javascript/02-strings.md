# Set: Strings
Description: How strings work in JavaScript and the built-in methods for searching, slicing, transforming and comparing them.

Q: If strings are primitives, how can you call methods on them?
A: JavaScript temporarily wraps the string primitive in a String object, called autoboxing, runs the method on it and returns a primitive result. That's why 'hi'.toUpperCase() works even though 'hi' isn't an object.

Q: Are strings mutable in JavaScript?
A: No, strings are immutable. Methods like toUpperCase, replace and slice return a new string instead of changing the original, and assigning to an index like str[0] = 'X' does nothing. To change a string you build a new one, and you can chain methods, like str.trim().toLowerCase().

Q: How do you get a string's length and access its characters?
A: str.length gives the number of characters. You read a character with bracket notation, str[0], or with str.at(-1), which accepts negative indexes to count from the end.

Q: How do you find where a character or word appears in a string?
A: indexOf returns the index of the first match and lastIndexOf the index of the last. Both return -1 if there's no match, and both work for single characters and longer substrings. If you only need a yes or no, includes is clearer than checking indexOf !== -1.

Q: What's the difference between slice and substring?
A: Both return part of a string, from a start index up to but not including an end index, without changing the original. The difference is negative numbers: slice counts them from the end, so 'airline'.slice(-4) is 'line', while substring treats them as 0. I use slice, since arrays have it too.

Q: How do you check whether a string contains, starts with or ends with a substring?
A: includes returns true if the substring appears anywhere, startsWith checks the beginning and endsWith checks the end. All three return booleans and are case-sensitive, so I normalize case first when the input comes from users, for example email.toLowerCase().endsWith('@gmail.com').

Q: Why should you normalize a string's case before comparing it?
A: String comparisons are case-sensitive, so 'Knife' and 'knife' don't match. When comparing user input like emails or search terms, I convert both sides with toLowerCase() and usually trim() the whitespace first.

Q: How would you capitalize the first letter of a name?
A: Take the first character, uppercase it, and add the rest lowercased: name[0].toUpperCase() + name.slice(1).toLowerCase(). For a full name, split it on spaces, capitalize each word with map and join the words back together. Since strings are immutable, this returns a new string.

Q: How do you remove whitespace from a string?
A: trim() removes whitespace from both ends, and trimStart() and trimEnd() remove it from one side. They don't touch spaces in the middle; for those, use replaceAll(' ', '') or a regular expression. Trimming is a standard step when cleaning form input, usually combined with toLowerCase for emails.

Q: What's the difference between replace and replaceAll?
A: With a string pattern, replace changes only the first match and replaceAll changes every match. Both return a new string. Older code does the same with a regular expression and the g flag, like str.replace(/ /g, '').

Q: How do split and join work together?
A: split breaks a string into an array at a separator, so 'a-b-c'.split('-') gives ['a', 'b', 'c']. join does the opposite, combining an array into a string, like words.join(' '). Together they let you split a sentence into words, map over them, and join them back.

Q: What do padStart and padEnd do, and when would you use them?
A: They add a character to the start or end of a string until it reaches a given length, so '5'.padStart(2, '0') gives '05'. They're useful for formatting times and ids, and for aligning text. A classic example is masking a card number: take the last four digits with slice(-4) and padStart them back to the full length with '*'.

Q: How do you repeat a string?
A: str.repeat(n) returns a new string with the original repeated n times, like '-'.repeat(10). It's handy for building separators, simple text bars or indentation.

Q: What are template literals, and why use them instead of concatenation?
A: Template literals are strings written with backticks that can embed expressions with ${...}, like `Hello, ${name}`. They're easier to read than chaining + operators, can span multiple lines and can hold any expression, including function calls and ternaries.
