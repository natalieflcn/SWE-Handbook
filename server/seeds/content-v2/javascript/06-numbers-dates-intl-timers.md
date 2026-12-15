# Set: Numbers, Dates, Intl & Timers
Description: How JavaScript stores numbers, rounding and parsing, BigInt, working with dates, formatting for any locale with Intl, and timers.

Q: Why doesn't 0.1 + 0.2 equal 0.3 in JavaScript?
A: JavaScript numbers are floating-point values stored in binary, and some decimals like 0.1 can't be stored exactly, just as 1/3 can't be written exactly in decimal. So 0.1 + 0.2 is 0.30000000000000004. For money, store amounts as integers in cents.

Q: How do Number, parseInt and parseFloat differ when converting strings?
A: Number('42') and the unary plus +'42' convert the whole string and return NaN if any part isn't numeric. parseInt('42px', 10) and parseFloat('2.5rem') read a number from the start and stop at the first invalid character, so they're useful for values with units.

Q: What is NaN, and how do you check for it?
A: NaN means "Not a Number": the result of an invalid numeric operation, like Number('abc') or 0 / 0. Its type is still 'number', and it's the only value not equal to itself, so NaN === NaN is false. Use Number.isNaN(x) to check for it.

Q: How do you check whether a value is a valid number or an integer?
A: Number.isFinite(x) returns true only for real numbers, excluding NaN and Infinity, which makes it a good general check. Number.isInteger(x) checks for whole numbers. Neither converts its argument, so Number.isFinite('5') is false: convert user input first, then check it.

Q: What's the difference between Math.round, Math.floor, Math.ceil and Math.trunc?
A: Math.round rounds to the nearest integer, Math.ceil rounds up and Math.floor rounds down. Math.trunc just removes the decimal part. They differ for negative numbers: Math.floor(-2.5) is -3, because it rounds toward negative infinity, while Math.trunc(-2.5) is -2.

Q: How do you round to a set number of decimal places?
A: num.toFixed(2) rounds to two decimals but returns a string, so convert it back with + or Number() if you need to keep calculating: +num.toFixed(2). For display, Intl.NumberFormat is also a good option because it handles locale formatting.

Q: How do you generate a random integer in a range?
A: Math.random() returns a float from 0 up to but not including 1. For an integer from min to max inclusive: Math.floor(Math.random() * (max - min + 1)) + min, so a dice roll is Math.floor(Math.random() * 6) + 1. Math.random isn't secure, so don't use it for tokens or passwords.

Q: What are some common Math methods?
A: Math.max and Math.min return the largest and smallest of their arguments, so use spread for arrays: Math.max(...nums). Math.sqrt returns a square root, Math.abs an absolute value, Math.pow a power (the same as **), and Math.PI is pi.

Q: What does the remainder operator % do, and what is it used for?
A: a % b returns the remainder after dividing a by b, so 7 % 3 is 1. Common uses are checking whether a number is even (n % 2 === 0), doing something every nth iteration (i % 3 === 0) and wrapping an index around an array (i % arr.length).

Q: What are numeric separators?
A: Underscores you can put in number literals to make them easier to read, like 1_000_000 or 0.000_001. The engine ignores them, so the value doesn't change. They only work in code: Number('1_000') returns NaN, so they can't appear in strings you parse.

Q: What is the largest safe integer, and what is BigInt for?
A: Number.MAX_SAFE_INTEGER is 2^53 - 1, about 9 quadrillion. Above it, regular numbers lose precision. BigInt represents integers of any size. You create one by adding n, like 123n, or with BigInt(value). It's used for very large ids and similar values.

Q: What are the limitations of BigInt?
A: You can't mix BigInts and regular numbers in arithmetic without converting one first; 10n + 1 throws a TypeError. Math methods don't accept BigInts, and division drops the decimal part, so 11n / 3n is 3n. Also 10n == 10 is true, but 10n === 10 is false because the types differ.

Q: How do you create a Date?
A: new Date() gives the current date and time. You can also pass a date string, like new Date('2025-08-02'); separate parts, like new Date(2025, 7, 2); or a timestamp in milliseconds since 1970. Date.now() returns the current timestamp. ISO strings are the most reliable format to parse.

Q: What are the common gotchas with JavaScript dates?
A: Months are zero-based, so January is 0 and December is 11, while days of the month start at 1. getDay returns the day of the week, not the day of the month, which is getDate. Dates are also mutable, so setters change the original object.

Q: How do you read parts of a date, or convert it to a string or a number?
A: getFullYear, getMonth (zero-based), getDate (day of the month), getDay (day of the week) and getHours read the parts of a date. toISOString returns a standard ISO string in UTC, a good format for storing and sending dates. getTime() returns the timestamp in milliseconds.

Q: How do you calculate the number of days between two dates?
A: Subtracting two dates gives the difference in milliseconds, so divide by the milliseconds in a day: Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24)). For more complex date math, a library like date-fns is more reliable.

Q: What is the Intl API?
A: Intl is the built-in internationalization API for formatting values the way a locale expects. Intl.DateTimeFormat formats dates and Intl.NumberFormat formats numbers, currencies and percentages. You pass a locale like 'en-US' or 'de-DE', plus an options object.

Q: How do you format a number as currency or with units using Intl?
A: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(1234.5) gives '$1,234.50'. The style can also be 'decimal', 'percent' or 'unit', and minimumFractionDigits and maximumFractionDigits control the decimals.

Q: How do you format a date for a user's locale?
A: new Intl.DateTimeFormat(locale, options).format(date), or the shortcut date.toLocaleDateString(locale, options). The options choose what to show and how, like { year: 'numeric', month: 'long', day: 'numeric' }, which gives 'August 2, 2025' in en-US. The same code shows '2. August 2025' in de-DE.

Q: What's the difference between setTimeout and setInterval?
A: setTimeout(fn, delay) runs a function once after a delay in milliseconds, and setInterval(fn, delay) runs it repeatedly, every delay milliseconds. Both return an id that you pass to clearTimeout or clearInterval to cancel them. The delay is a minimum, not a guarantee.

Q: Why should you clear timers, and when?
A: A timer keeps its callback, and everything it references, in memory until it fires or is cleared. Forgetting to clear an interval when a component unmounts causes memory leaks and callbacks that run on things that no longer exist. In React, clear timers in the useEffect cleanup.
