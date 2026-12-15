# Set: Callbacks, Promises & Fetch
Description: Synchronous versus asynchronous code, AJAX, and handling async results with callbacks, promises and the Fetch API, including errors.

Q: What's the difference between synchronous and asynchronous code?
A: Synchronous code runs line by line, and each line waits for the previous one, so a slow task blocks everything after it. Asynchronous code starts a long task, like a network request, and lets the rest keep running; the result is handled later. JavaScript relies on this to stay responsive.

Q: What is AJAX?
A: AJAX means requesting data from a server in the background and updating part of the page without a full reload. Despite the name, modern APIs usually send JSON, not XML. Today you do it with the Fetch API or a library like Axios.

Q: What was callback hell, and how was it solved?
A: Callback hell is deeply nested callbacks, where each async step runs inside the previous one's callback. The code drifts to the right and is hard to read. Promises fixed it by letting you chain steps, and async/await made it read like synchronous code.

Q: What's the difference between a callback, a promise and async/await?
A: They're three ways to handle the result of async work. A callback is a function called when the work finishes, and nesting them gets messy. A promise is an object for the eventual result that you chain with then and catch. async/await is syntax over promises that reads like normal code. I use async/await by default.

Q: What is a promise?
A: A promise is an object that represents the eventual result of an async operation, a placeholder for a value that isn't ready yet. It ends up either fulfilled with a value or rejected with an error. You handle it with then and catch, or with await.

Q: What are the states of a promise?
A: There are three: pending while the operation is in progress, fulfilled when it succeeded with a value, and rejected when it failed with an error. Once it's fulfilled or rejected, it can't change.

Q: How do then, catch and finally work?
A: then runs when the promise is fulfilled and receives the value. catch runs when it's rejected, or when an earlier step throws. finally runs either way, so it's good for cleanup like hiding a loading spinner. Each returns a new promise, which makes chaining possible.

Q: How does promise chaining work?
A: Every then returns a new promise. If its callback returns a value, the next then receives it; if it returns a promise, the chain waits for it. That gives you sequential steps without nesting: fetch(url).then(res => res.json()).then(data => ...). One catch at the end handles errors from any step.

Q: What happens to a promise rejection that's never caught?
A: It becomes an unhandled promise rejection. The browser logs an error, and recent versions of Node.js crash the process. Always end a chain with catch, or wrap awaits in try/catch.

Q: What is the Fetch API, and how do you use it?
A: fetch(url, options) makes an HTTP request and returns a promise that resolves to a Response. To read the body, call res.json() or res.text(), which return another promise. For a POST, pass options: fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).

Q: Does fetch reject when the server returns a 404 or a 500?
A: No. fetch only rejects on network failures, like being offline. A 404 or 500 still counts as a successful response, so you check it yourself: if (!res.ok) throw new Error(`Request failed: ${res.status}`). Throwing inside then sends it to your catch.

Q: What does res.json() do?
A: It reads the response body and parses it as JSON. It returns a promise because the body may still be arriving. It rejects if the body isn't valid JSON, for example when a server returns an HTML error page.

Q: How do you create a promise yourself?
A: Use the Promise constructor: new Promise((resolve, reject) => { ... }). Call resolve(value) when the operation succeeds and reject(error) when it fails. For example, a sleep helper: const wait = ms => new Promise(resolve => setTimeout(resolve, ms)).

Q: What is promisifying?
A: Promisifying converts a callback-based function into one that returns a promise, so you can use then or await with it. You wrap the call in new Promise and call resolve or reject from the original callback. Node has util.promisify for this.
