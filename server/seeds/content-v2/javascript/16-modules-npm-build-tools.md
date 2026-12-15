# Set: Modules, npm & Build Tools
Description: Organizing code into ES modules, CommonJS, npm and package.json, and what bundlers, transpilers and polyfills do to prepare code for production.

Q: What is a module, and why split code into modules?
A: A module is a reusable piece of code in its own file, with its own scope. It exports what others can use and imports what it needs. Modules keep code organized, hide details behind a public API and avoid clashes between global variables.

Q: What are ES modules, and how do they differ from regular scripts?
A: ES modules are JavaScript's built-in module system, using import and export. Unlike regular scripts, their top-level variables stay inside the module instead of becoming globals, and they run in strict mode. In the browser you load one with <script type="module">.

Q: What's the difference between named and default exports?
A: A module can have many named exports, imported by exact name in curly braces: import { add } from './math.js'. It can have one default export, imported under any name: import calc from './math.js'. Many teams prefer named exports because names stay consistent across files.

Q: How do you rename imports, or import everything from a module?
A: Use as to rename: import { totalPrice as price } from './cart.js' avoids naming clashes. import * as Cart from './cart.js' imports everything into one namespace object, used like Cart.addToCart().

Q: Are imports copies of the exported values?
A: No. ES module imports are live bindings: they point to the exported variable itself, not a copy. If the exporting module changes an exported let, importers see the new value. Importers can't reassign it.

Q: How are ES modules loaded?
A: Imports are static, so they're found when the main module is parsed, before any code runs. The modules are downloaded, then each module's code runs once, dependencies first. For loading on demand, use dynamic import(), which returns a promise.

Q: What is top-level await?
A: Top-level await lets you use await at the top level of an ES module, outside an async function. It pauses that module until the promise settles, and modules that import it wait too, so use it carefully.

Q: What's the difference between ES modules and CommonJS?
A: CommonJS is Node.js's original module system, using require() and module.exports, and it loads modules synchronously. ES modules use import and export and load asynchronously, which enables tree shaking. ES modules are the standard for new code.

Q: What was the module pattern?
A: Before ES modules, developers used an IIFE that kept private variables inside and returned an object with only the public functions. The returned functions kept access to the private variables through closures. It gave privacy without polluting the global scope.

Q: What is npm?
A: npm (Node Package Manager) is a command-line tool and an online registry of open-source packages. It installs packages into node_modules, records them in package.json, and locks exact versions in package-lock.json. It also runs scripts like npm run build.

Q: What is package.json?
A: package.json is a project's manifest. It lists the project's name, its dependencies and devDependencies, and scripts you run with npm run. npm install installs everything it lists, which is why node_modules doesn't need to be committed.

Q: What is semantic versioning, and what do ^ and ~ mean in package.json?
A: Semantic versioning is MAJOR.MINOR.PATCH: a major version can break things, a minor adds backward-compatible features and a patch fixes bugs. In package.json, ^1.2.3 allows updates up to the next major version, and ~1.2.3 only allows patch updates.

Q: What does a build process do for a JavaScript app?
A: It turns development code into optimized files for production. Bundling combines modules into a few files. Transpiling converts modern syntax, TypeScript and JSX into code browsers understand. Minification shrinks the files. Tools like Vite and webpack run these steps.

Q: What does a bundler do, and why do we still use one?
A: A bundler starts from an entry file, follows every import and combines the modules into a few optimized files. It also removes unused code and minifies. Browsers support modules natively, but loading hundreds of small files is slow, so bundling still helps performance.

Q: What is tree shaking?
A: Tree shaking is removing code that's never used from the final bundle. Because ES module imports and exports are static, a bundler can see which exports are actually used and drop the rest.

Q: What is hot module replacement?
A: Hot module replacement (HMR) swaps a changed module into the running app during development without a full page reload. That keeps the app's current state, like form inputs, so you see changes instantly. Vite provides it.

Q: What's the difference between transpiling and polyfilling?
A: Transpiling converts new syntax into older syntax that does the same thing, like arrow functions into regular functions; Babel is the classic tool. Polyfilling adds code that implements missing features, like Promise, in older browsers. Transpiling can't create new APIs.

Q: How do you control which browsers your build supports?
A: With a browserslist configuration, in package.json or a .browserslistrc file, using queries like "> 0.5%, last 2 versions". Tools like Babel and Autoprefixer read it to decide what to transpile. Targeting only modern browsers gives smaller bundles.

Q: What are environment variables in a frontend project, and what's the catch?
A: They hold configuration that differs per environment, like the API URL. In Vite, only variables starting with VITE_ reach client code, read with import.meta.env.VITE_API_URL. They're baked into the bundle, so anyone can read them in the browser. Never put secrets in them.
