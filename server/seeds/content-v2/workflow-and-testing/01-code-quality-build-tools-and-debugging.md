# Set: Code Quality, Build Tools and Debugging
Description: Linting and formatting with ESLint and Prettier, bundlers, builds, tree-shaking and source maps, a basic GitHub Actions workflow, browser debugging and Lighthouse.

Q: What is ESLint, and why is it valuable in a project?
A: ESLint is a linter: it reads your code without running it to find bugs and enforce rules. It catches things like unused variables, undefined references and, with the React hooks plugin, missing useEffect dependencies. It finds problems before runtime, keeps a team's code consistent, and shows feedback in the editor as you type.

Q: What's the difference between a linter like ESLint and a formatter like Prettier?
A: A linter finds code quality problems and possible bugs, like an unused variable. A formatter only changes appearance: indentation, quotes, semicolons and line length, so the whole team uses one style. Teams usually run both, and add eslint-config-prettier so ESLint's style rules don't clash with Prettier.

Q: Why shouldn't you routinely suppress linter warnings with disable comments?
A: Lint rules exist because they catch real bugs or enforce team standards, and a disable comment hides the problem instead of fixing it. Do it only for a justified exception: disable one line, name the rule, and add a comment saying why. For example, silencing exhaustive-deps usually hides a stale closure bug.

Q: How do you make sure lint and formatting checks actually run on every change?
A: Use layers. The editor shows feedback and formats on save. A pre-commit hook (Husky with lint-staged) checks the staged files. But hooks can be skipped with git commit --no-verify, so the real enforcement is a CI job that runs lint and the format check on every pull request and blocks the merge if it fails.

Q: What does a JavaScript bundler like Vite or webpack do?
A: A bundler starts at an entry file, follows every import, and combines your modules and assets into a few optimized files for the browser. It can also convert TypeScript and JSX and minify the code. That means fewer requests and smaller downloads.

Q: What's the difference between a development build and a production build?
A: A development build is for developers: readable code, hot reloading, detailed errors and source maps. A production build is for users: the code is minified and unused code is removed, so it's smaller and faster. Measure performance on the production build, not the dev server.

Q: What is tree-shaking, and how does it affect bundle size?
A: Tree-shaking is when the bundler removes code that is exported but never imported, so it doesn't end up in the final bundle. It works best with ES modules, because import and export can be analyzed without running the code. It still helps to import only what you need, like import { debounce } from 'lodash-es' instead of all of lodash.

Q: What is a source map, and why do production builds ship them?
A: A source map maps minified code back to your original files and line numbers. Without one, a production error points at line 1 of a minified file. With one, DevTools and error trackers like Sentry show the real file and function, so you can debug.

Q: How would you set up a basic GitHub Actions workflow for a Node.js project?
A: GitHub Actions is GitHub's built-in CI/CD. You add a YAML file in .github/workflows/ that runs on push and pull_request. The job checks out the code, sets up Node, runs npm ci, then lint, test and build. If any step fails, the pull request shows a red check. Secrets go in the repository settings, never in the code.

Q: How do you debug a JavaScript runtime error in the browser?
A: Start in the Console: read the error message and stack trace, which point to the file and line. Then set a breakpoint in the Sources panel and step through, checking variables and the call stack. If an API call is involved, check the Network tab for the status code and response. console.log is fine for quick checks, but remove it afterwards.

Q: What is Lighthouse, and how do you use it?
A: Lighthouse is an auditing tool that scores a page from 0 to 100 for Performance, Accessibility, Best Practices and SEO, and lists specific fixes, like compressing images or adding alt text. You run it from the Lighthouse tab in Chrome DevTools, ideally on a production build in an incognito window so extensions don't skew the result.
