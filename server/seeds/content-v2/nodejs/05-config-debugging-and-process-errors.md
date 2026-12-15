# Set: Environment Variables, Debugging and Process Errors
Description: Configuring Node apps with environment variables and .env files, auto-restart and debugging tools, unhandled rejections and uncaught exceptions, graceful shutdown, and the crypto module.

Q: What are environment variables, and how do you use them in Node?
A: Environment variables are key-value settings supplied by the operating system, used to keep configuration and secrets like database URLs and API keys out of the code. In Node they're on process.env, like process.env.PORT. Values are always strings, so convert them yourself, for example Number(process.env.PORT).

Q: What information and controls does the process object give you?
A: process is a global object that represents the running program. Useful reads: process.argv (command-line arguments), process.env (environment variables) and process.cwd() (current folder). Use process.exit(code) to end with a status, though it stops immediately and drops pending work.

Q: What is NODE_ENV, and what does it change?
A: NODE_ENV is a convention for naming the environment, usually development, production or test. Node itself doesn't change, but libraries do: Express caches views and gives less verbose errors in production. Set it like NODE_ENV=production node app.js.

Q: How do you load variables from a .env file?
A: Use the dotenv package: require('dotenv').config() at the top of the entry file. It reads the file and copies the values into process.env, available from every module. Newer Node versions can do it natively with node --env-file=.env app.js. Add .env to .gitignore and commit an .env.example without secrets.

Q: What's the difference between a .env file and a config file, and how do you keep secrets safe?
A: A .env file holds secrets and per-machine values, so it's never committed. A config file like config.js is committed and holds non-secret settings, usually reading from process.env. Keep .env in .gitignore and commit an .env.example with fake values.

Q: How do you validate configuration at startup?
A: Read every required variable once in a single config module and fail fast if one is missing or invalid, instead of failing later in a request. For example, check that DATABASE_URL exists and PORT is a number. Then the rest of the code imports the config object, not process.env.

Q: How do you restart a Node server automatically when files change?
A: In development, use nodemon (nodemon server.js), which restarts the process whenever watched files change. Newer Node versions have it built in: node --watch server.js, so no extra dependency is needed. Put it in a script, like "dev": "node --watch server.js". Neither tool is for production; use a process manager or a container platform there.

Q: How do you debug a Node.js application?
A: Start it with the inspector: node --inspect server.js, or --inspect-brk to pause on the first line. Then attach Chrome DevTools through chrome://inspect, or use the VS Code debugger. You can set breakpoints, step through code, inspect variables and evaluate expressions. console.log is fine for quick checks, but breakpoints show the real state.

Q: What is an unhandled promise rejection, and what does Node do about it?
A: It's a rejected promise with no catch handler and no await inside try/catch. Since Node 15, it's thrown as an uncaught exception, which crashes the process. The real fix is handling errors at the source by always awaiting or catching promises.

Q: How do you handle unhandledRejection and uncaughtException globally, and should you keep running?
A: Register process.on handlers as a last resort for logging. Don't keep running as if nothing happened, because after an uncaught error the app's state is unknown. Log it, close the server gracefully, then exit with process.exit(1) and let a process manager like PM2 restart it.

Q: What is the difference between unhandledRejection and uncaughtException?
A: unhandledRejection fires when a promise is rejected and nothing handles it, like a forgotten await or catch. uncaughtException fires when a synchronous error is thrown and nothing catches it. Both are for logging and cleanup, not for recovery.

Q: How do you shut down a Node server gracefully?
A: Listen for SIGTERM and SIGINT, which orchestrators and Ctrl+C send. In the handler, call server.close() to stop accepting new connections and let in-flight requests finish, close database connections, then exit. This avoids dropped requests during deploys.

Q: What does the crypto module provide, and how do you generate a secure random token?
A: crypto is Node's built-in module for random bytes, hashes, password hashing (scrypt, pbkdf2), encryption and more. For a random token, such as a password reset token: crypto.randomBytes(32).toString('hex'). Store only a hash of it, like createHash('sha256').update(token).digest('hex'), so a leaked database doesn't leak working tokens.

Q: Why use crypto.randomBytes instead of Math.random for tokens?
A: Math.random is a fast, predictable generator that isn't designed for security. crypto.randomBytes and crypto.randomUUID use a cryptographically secure source, so tokens and session IDs can't be guessed. Use Math.random only for non-security things like shuffling a list.
