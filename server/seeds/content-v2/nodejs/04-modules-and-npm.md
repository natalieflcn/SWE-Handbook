# Set: Node Modules and npm Packages
Description: How require, module.exports and the module cache work, how ES modules differ in Node, and how npm, package.json, semver and lock files manage dependencies.

Q: What is a module in Node.js, and which module systems does Node support?
A: In Node, every file is its own module with its own scope, so top-level variables don't leak into other files. Node has two module systems. CommonJS is the original one, with require and module.exports, and is the default for .js files. ES modules use import and export and are enabled by "type": "module" in package.json or the .mjs extension.

Q: What happens when you call require('./file')?
A: Node resolves the path to an absolute filename, loads the file, wraps its code in a function, runs it, and returns the value of module.exports. It also stores the result in a cache keyed by the filename. Loading is synchronous, which is fine at startup but one reason require shouldn't be called repeatedly inside request handlers.

Q: What is the module wrapper function, and what variables does it give you?
A: Node wraps each CommonJS file in a function before running it, which is why top-level variables are local to the file. The wrapper's parameters are exports, require, module, __filename and __dirname. They look global but are really local arguments to the wrapper. That's also why a top-level return works in a CommonJS file.

Q: What's the difference between exports and module.exports?
A: exports starts out pointing to the same object as module.exports, but require always returns module.exports. Use exports.add = fn to add named values, or module.exports = X to export one thing. If you assign exports = something, the export stays an empty object.

Q: When would you use module.exports instead of exports?
A: Use module.exports when the module exports a single value, like a class, function or router: module.exports = class Calculator {}. Use exports.name = value for a group of named helpers, which callers pick with destructuring: const { add } = require('./math').

Q: How does Node's module cache work, and what does it mean in practice?
A: After the first require of a file, Node caches its module.exports. Later requires return the cached object without running the file again. So top-level code runs once and every importer shares one instance, which makes a module a simple singleton, handy for a database connection.

Q: How does Node find the module you require?
A: Core modules like fs are matched first. A path starting with ./ or ../ is resolved relative to the current file, trying the exact name, then .js and .json extensions, then a folder's index.js. A bare name like express is searched in node_modules folders in the current directory and then each parent directory.

Q: What happens with circular dependencies in CommonJS?
A: If a requires b and b requires a, b gets a's partially filled exports: only what a had exported before it called require. Node doesn't throw, so you get undefined values that fail later. Avoid it by moving shared code into a third module.

Q: How do you use ES modules in Node.js?
A: Use import and export syntax in files Node treats as ES modules: set "type": "module" in package.json, or name the files .mjs. Relative imports need the full file extension, like import { add } from './math.js'. Core modules work as import fs from 'node:fs'. Top-level await is allowed.

Q: What practical differences do you hit when switching from CommonJS to ES modules in Node?
A: There is no require, module.exports, __filename or __dirname in ES modules; use import.meta.url instead. Imports are static, relative paths need file extensions, and the code is always in strict mode. Top-level await works.

Q: Can CommonJS and ES modules import each other?
A: An ES module can import a CommonJS module, getting module.exports as the default export. A CommonJS file can't use import syntax, but it can use dynamic import('./x.mjs'), which returns a promise. Mixing the two causes errors like ERR_REQUIRE_ESM, so pick one system per project when you can.

Q: How do you read a JSON file in Node, and why not always use require?
A: In CommonJS, require('./data.json') parses the file and returns the object. It's synchronous and cached, so changes to the file aren't picked up. For data that changes at runtime, read it with fs.promises.readFile and JSON.parse the text.

Q: What are npm and package.json for?
A: npm is Node's package manager: a command-line tool and a public registry of packages. package.json is the project's manifest, holding its name, scripts and dependencies with version ranges. Anyone can clone the project and run npm install to rebuild it.

Q: What's the difference between dependencies and devDependencies?
A: dependencies are packages the app needs at runtime in production, like express. devDependencies are only needed while developing or building, like eslint, a test runner or TypeScript, and you add them with npm install -D. Production installs can skip them with npm install --omit=dev, which keeps deployments smaller.

Q: How do you install, update and remove packages?
A: npm install express adds a runtime dependency, and npm install -D eslint adds a dev dependency. npm install with no name installs everything in package.json. npm uninstall express removes a package, and npm update upgrades within the allowed version ranges.

Q: What's the difference between a local and a global install?
A: A local install goes in the project's node_modules and is recorded in package.json, so each project has its own version. A global install (npm install -g) is available everywhere on your machine. Prefer local for project dependencies so teammates and CI get the same version.

Q: What is semantic versioning?
A: Semantic versioning uses three numbers, major.minor.patch, such as 4.18.2. A patch fixes bugs, a minor adds features without breaking anything, and a major may include breaking changes. It's a convention, so still read the changelog for major upgrades.

Q: What do ^ and ~ mean in a dependency version?
A: They set which updates npm may install. ^1.3.4 allows minor and patch updates, anything from 1.3.4 up to but not including 2.0.0. ~1.3.4 allows only patch updates, up to but not including 1.4.0. An exact version like 1.3.4 allows no updates.

Q: What is package-lock.json, and should you commit it?
A: package-lock.json records the exact version of every installed package, including dependencies of dependencies. package.json only has ranges, so without it two installs can get different versions. Commit it so every developer, CI run and server gets identical dependencies.

Q: What's the difference between npm install and npm ci?
A: npm install can update the lock file and reuses an existing node_modules. npm ci deletes node_modules and installs exactly what the lock file says, failing if it doesn't match package.json. Use npm ci in CI and production builds, and npm install when changing dependencies.

Q: What are npm scripts, and how do you run them?
A: The scripts field in package.json maps names to shell commands, like "dev": "node --watch server.js". Run them with npm run dev; start and test also work as npm start and npm test. Locally installed tools like eslint work in scripts without npx.

Q: How does pnpm differ from npm, and why might a team pick it?
A: Both install from the npm registry and read package.json, but pnpm keeps one copy of each package version in a global store and links it into projects. That saves disk space and speeds up installs. npm ships with Node and is the default, while pnpm is popular in monorepos.

Q: How do you keep a Node project's dependencies safe?
A: Run npm audit to check for known vulnerabilities, and fix with npm audit fix or by upgrading. Commit the lock file and use npm ci in CI. Add dependencies carefully, since every package runs with full access to your process.
