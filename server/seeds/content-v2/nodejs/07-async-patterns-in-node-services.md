# Set: Async Patterns in Node Services
Description: Backend scenarios with promises in Node services: promisifying callbacks, missing awaits and returns, parallel versus dependent calls, partial failures, external APIs and unhandled rejections.

Q: How do you use async and await with callback-based APIs like fs.readFile?
A: For the file system, import the promise version: import { readFile } from 'node:fs/promises'; const text = await readFile('data.txt', 'utf8'). For other legacy error-first callback functions, wrap them with util.promisify: const query = promisify(legacyDb.query).bind(legacyDb). The promise rejects with the callback's error, so try/catch works.

Q: The condition if (isAllowed(user)) always passes because isAllowed is async. What's wrong?
A: An async function always returns a Promise, and a Promise object is truthy whatever it later resolves to, so the check always passes. In permission code that lets everyone through. Fix it with if (await isAllowed(user)). ESLint's no-misused-promises rule catches this.

Q: A saveUser function calls database.save(user) inside braces but returns undefined. How do you fix it?
A: With braces, a function only returns what you explicitly return, so the Promise from database.save is dropped. Callers who await saveUser() don't actually wait, and a failure becomes an unhandled rejection. Fix it with return database.save(user), or make the function async and await it.

Q: When can you use Promise.all in a service, and when can't you?
A: Use it for independent calls: const [user, orders] = await Promise.all([getUser(id), getOrders(id)]) takes as long as the slower call, not both added up. Don't use it for dependent steps. If chargePayment needs the id from createOrder, await createOrder first.

Q: Promise.all rejects while a route loads several required records. How should the route handle it?
A: If every record is required, failing fast is correct. Catch the error, send no partial data, and pass it to next(err) so the right status goes out: 404 for a missing record, 502 for a failed upstream service, 500 for our own bug.

Q: A dashboard can still render when one of five optional data sources fails. How do you collect the results?
A: Use Promise.allSettled. It waits for every promise and returns { status: 'fulfilled', value } or { status: 'rejected', reason } for each, so one failure doesn't hide the others. Show the successful sections, log the rejected ones, and keep Promise.all for data the response can't do without.

Q: An external API returns 200 and valid JSON, but a required user id is missing. What should your service do?
A: Don't trust it. A 200 only means the request worked, not that the data has the shape you expect. Validate the response against a schema, for example with Zod, and if a required field is missing, log it and return a 502 to your client. Otherwise bad data fails later or gets saved.

Q: How do you keep an external API failure from leaking internal details through your endpoint?
A: Catch the error, log the full details on the server, and send the client a generic message with a suitable status, like 502 for a bad upstream response. Never forward the upstream body, URLs, API keys or stack traces. In Express, let one central error handler decide what the client sees.

Q: A Node command exits with an unhandled rejection. How do you find the cause without hiding it globally?
A: Read the stack trace and rejection reason to find the promise with no handler. The usual causes are a missing await or .catch(). Fix it where the error starts, and don't add a global handler to silence it, because that hides real bugs.
