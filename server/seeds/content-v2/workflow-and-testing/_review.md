# workflow-and-testing: before and after

31 answers changed, 0 left as they were (not listed).

## Code Quality, Build Tools and Debugging (01-code-quality-build-tools-and-debugging.md)

**What is ESLint, and why is it valuable in a project?**

- Before: ESLint is a linter: it statically analyzes your code without running it, to find bugs and enforce rules. It catches unused variables, undefined references, unreachable code and, with eslint-plugin-react-hooks, missing useEffect dependencies and hooks called conditionally. It's valuable because it finds bugs before runtime, keeps a team's code consistent, and gives feedback in the editor as you type. Current ESLint is configured with a flat config file, eslint.config.js.
- After: ESLint is a linter: it reads your code without running it to find bugs and enforce rules. It catches things like unused variables, undefined references and, with the React hooks plugin, missing useEffect dependencies. It finds problems before runtime, keeps a team's code consistent, and shows feedback in the editor as you type.

**What's the difference between a linter like ESLint and a formatter like Prettier?**

- Before: A linter finds code quality problems and possible bugs, such as an unused variable or a missing dependency. A formatter only rewrites appearance: indentation, quotes, semicolons and line length, always in one consistent style, with no debates in code review. Prettier can't tell you your code is wrong, and ESLint shouldn't spend time on style. Teams run both, and add eslint-config-prettier so ESLint turns off any rules that would clash with Prettier's output.
- After: A linter finds code quality problems and possible bugs, like an unused variable. A formatter only changes appearance: indentation, quotes, semicolons and line length, so the whole team uses one style. Teams usually run both, and add eslint-config-prettier so ESLint's style rules don't clash with Prettier.

**Why shouldn't you routinely suppress linter warnings with disable comments?**

- Before: Lint rules exist because they catch real bugs or enforce team standards, and a disable comment hides the problem instead of fixing it. Routine suppression leads to rule erosion, hidden bugs and a codebase where warnings get ignored. Suppress only for a justified exception: scope it to one line with eslint-disable-next-line, name the rule, and add a comment saying why. For example, silencing exhaustive-deps usually hides a stale closure bug that you should fix instead.
- After: Lint rules exist because they catch real bugs or enforce team standards, and a disable comment hides the problem instead of fixing it. Do it only for a justified exception: disable one line, name the rule, and add a comment saying why. For example, silencing exhaustive-deps usually hides a stale closure bug.

**How do you make sure lint and formatting checks actually run on every change?**

- Before: Use several layers. The editor shows ESLint and Prettier feedback while you type, and format-on-save fixes style. A pre-commit hook, set up with Husky and lint-staged, runs the tools only on the staged files. But hooks can be skipped with git commit --no-verify, so the real enforcement is a CI job that runs the lint and format check on every pull request and blocks the merge if it fails.
- After: Use layers. The editor shows feedback and formats on save. A pre-commit hook (Husky with lint-staged) checks the staged files. But hooks can be skipped with git commit --no-verify, so the real enforcement is a CI job that runs lint and the format check on every pull request and blocks the merge if it fails.

**What does a JavaScript bundler like Vite or webpack do?**

- Before: A bundler starts at an entry file, follows every import, and combines your modules and assets into a few optimized files for the browser. Along the way it transpiles modern syntax, TypeScript and JSX, minifies the code, splits it into chunks, and handles CSS and images. That means fewer requests and smaller downloads. Vite also serves source files as native ES modules during development, which gives a very fast dev server with hot module replacement, and bundles only for production.
- After: A bundler starts at an entry file, follows every import, and combines your modules and assets into a few optimized files for the browser. It can also convert TypeScript and JSX and minify the code. That means fewer requests and smaller downloads.

**What's the difference between a development build and a production build?**

- Before: A development build is optimized for developer experience: readable code, hot module replacement, detailed error messages, extra warnings and source maps. It's larger and slower. A production build is optimized for users: the code is minified, tree-shaken and usually split into chunks, and dev-only code and warnings are removed, so it's smaller and faster. Always measure performance on the production build, for example vite build then vite preview, because dev numbers are misleading.
- After: A development build is for developers: readable code, hot reloading, detailed errors and source maps. A production build is for users: the code is minified and unused code is removed, so it's smaller and faster. Measure performance on the production build, not the dev server.

**What is tree-shaking, and how does it affect bundle size?**

- Before: Tree-shaking is when the bundler removes code that you export but nobody imports, so it never reaches the final bundle. It's reliable with ES modules because import and export are static and can be analyzed without running the code. CommonJS require is dynamic, so tools can only partly shake it. It also depends on the code having no side effects: libraries mark this with sideEffects: false in package.json. It shrinks bundles, but it's still best to import only what you need, like import { debounce } from 'lodash-es' rather than all of lodash.
- After: Tree-shaking is when the bundler removes code that is exported but never imported, so it doesn't end up in the final bundle. It works best with ES modules, because import and export can be analyzed without running the code. It still helps to import only what you need, like import { debounce } from 'lodash-es' instead of all of lodash.

**What is a source map, and why do production builds ship them?**

- Before: A source map is a file that maps minified, bundled code back to your original source files and line numbers. Without one, a production stack trace points at line 1, column 48210 of a minified file. With one, browser DevTools and error trackers like Sentry show the real file, line and function names, so you can debug production errors. Teams often upload source maps to the error tracker privately instead of serving them publicly, so users can't read the original source.
- After: A source map maps minified code back to your original files and line numbers. Without one, a production error points at line 1 of a minified file. With one, DevTools and error trackers like Sentry show the real file and function, so you can debug.

**How would you set up a basic GitHub Actions workflow for a Node.js project?**

- Before: GitHub Actions is GitHub's built-in CI/CD service. It runs workflows defined in YAML files in .github/workflows/, such as ci.yml. I'd trigger it with on: push and pull_request, then define a job that runs-on ubuntu-latest. The steps are: actions/checkout, actions/setup-node with a Node version and cache: npm, npm ci for a clean install from the lockfile, then npm run lint, npm test and npm run build. Any failing step fails the job and shows a red check on the pull request. Secrets, like deploy tokens, go in the repository's secrets settings and are read as secrets.NAME, never committed.
- After: GitHub Actions is GitHub's built-in CI/CD. You add a YAML file in .github/workflows/ that runs on push and pull_request. The job checks out the code, sets up Node, runs npm ci, then lint, test and build. If any step fails, the pull request shows a red check. Secrets go in the repository settings, never in the code.

**How do you debug a JavaScript runtime error in the browser?**

- Before: Start in the Console: read the error message and stack trace, which point to the file and line. Reproduce the error consistently, then set a breakpoint in the Sources panel and step through, inspecting variables and the call stack. If it involves an API call, check the Network tab for the status code, request payload and response. In a React app, React DevTools show props and state. Once you find the cause, fix it and confirm the fix. Targeted console.log or console.error calls are fine when a breakpoint is awkward, but remove them afterwards.
- After: Start in the Console: read the error message and stack trace, which point to the file and line. Then set a breakpoint in the Sources panel and step through, checking variables and the call stack. If an API call is involved, check the Network tab for the status code and response. console.log is fine for quick checks, but remove it afterwards.

**What is Lighthouse, and how do you use it?**

- Before: Lighthouse is an auditing tool that scores a page from 0 to 100 in Performance, Accessibility, Best Practices and SEO, and lists specific fixes, like compressing images, removing unused JavaScript or adding alt text. You run it from the Lighthouse tab in Chrome DevTools, or as a CLI or in CI to catch regressions. Test a production build in an incognito window, because dev builds and extensions skew scores. Lighthouse gives lab data from one simulated load, so it can differ from real-user data, which you get from field tools like the Chrome UX Report.
- After: Lighthouse is an auditing tool that scores a page from 0 to 100 for Performance, Accessibility, Best Practices and SEO, and lists specific fixes, like compressing images or adding alt text. You run it from the Lighthouse tab in Chrome DevTools, ideally on a production build in an incognito window so extensions don't skew the result.

## Testing (02-testing.md)

**What's the difference between unit, integration and end-to-end tests?**

- Before: A unit test checks one small piece, like a function or component, in isolation with its dependencies mocked. It's fast and pinpoints what broke. An integration test lets several real pieces work together, like a component with its state and API calls, or an Express route with a test database, so it catches bugs between units. An end-to-end test drives the whole app in a real browser, like logging in and checking out. It gives the most confidence but is the slowest and most brittle.
- After: A unit test checks one small piece, like a function, in isolation. It's fast and pinpoints what broke. An integration test checks several real pieces working together, like a component with its API calls. An end-to-end test drives the whole app in a real browser. It gives the most confidence but is the slowest.

**What kinds of tests are used in frontend development, and how many of each should you write?**

- Before: Static analysis, meaning linting and TypeScript, catches errors without running code. Then come unit tests (Vitest or Jest), integration or component tests (React Testing Library), and end-to-end tests (Playwright or Cypress). They differ in scope, speed and confidence. The testing pyramid says write many unit tests, fewer integration tests and a few E2E tests. The testing trophy, popular in frontend, puts the most weight on integration tests, because they give the best confidence for the cost, with static analysis as the base and E2E for critical flows only.
- After: Static analysis (linting, TypeScript) catches errors without running code. Then unit tests, component tests with React Testing Library, and a few end-to-end tests with Playwright or Cypress. The testing pyramid says many unit tests and few E2E tests. Many frontend teams favor integration tests, since they give the best confidence for the cost.

**How do you write a good unit test, and what should one test verify?**

- Before: A test should verify one behavior and fail for one reason. Structure it as arrange, act, assert: set up the input, call the code, check the result. Name it after the behavior, like returns 0 for an empty cart. Test the public output, not internal steps, and cover edge cases such as empty input, boundaries and errors. Keep tests independent so they pass in any order. For example: expect(add(2, 3)).toBe(5) is one test, and add with a negative number is a separate one.
- After: A test should verify one behavior and fail for one reason. Structure it as arrange, act, assert: set up the input, call the code, check the result. Name it after the behavior, like returns 0 for an empty cart. Test the public output, not internal steps, cover edge cases like empty input and errors, and keep tests independent of each other.

**What is mocking in tests, and what's the difference between a mock, a stub and a fake?**

- Before: Mocking replaces a real dependency with a controlled stand-in, so a test is fast, repeatable and focused on one unit. You replace things that are slow, random or external: network calls, the database, timers, dates, a payment API. A stub returns canned answers, a mock also records how it was called so you can assert on it, and a fake is a simple working version, like an in-memory database. In Vitest, vi.fn() makes a mock function (expect(onSave).toHaveBeenCalledWith(data)), vi.mock('./api') replaces a module, and Mock Service Worker intercepts requests. Don't over-mock, or the test only checks the mocks.
- After: Mocking replaces a real dependency, like a network call or the database, with a controlled stand-in so a test is fast and repeatable. A stub returns canned answers, a mock also records how it was called, and a fake is a simple working version, like an in-memory database. Don't over-mock, or the test only checks the mocks.

**What is React Testing Library, and what philosophy guides it?**

- Before: React Testing Library tests components by interacting with them the way a user would. Its guiding principle is that the more your tests resemble how your software is used, the more confidence they give you. So you test what the user sees and does, like text, buttons and labels, not internal details like state or method names. That makes tests resilient to refactoring: if you rewrite the internals but the behavior stays the same, the tests still pass.
- After: React Testing Library tests components the way a user uses them. Its principle is that the more your tests resemble real usage, the more confidence they give. So you test what the user sees and does, like text and buttons, not internal state. That keeps tests passing when you refactor the internals.

**How do you write a basic test for a React component with React Testing Library?**

- Before: Render the component, find elements the way a user would, interact, then assert on what's visible. With Vitest and user-event: render(<Counter />); const user = userEvent.setup(); await user.click(screen.getByRole('button', { name: /increment/i })); expect(screen.getByText('Count: 1')).toBeInTheDocument(). The toBeInTheDocument matcher comes from jest-dom, and the test environment is jsdom. Always await user-event calls, and don't assert on component state.
- After: Render the component, find elements the way a user would, interact, then assert on what's visible: render(<Counter />); await userEvent.click(screen.getByRole('button', { name: /increment/i })); expect(screen.getByText('Count: 1')).toBeInTheDocument(). Await user-event calls, and don't assert on component state.

**Which RTL queries should you prefer, and how do you test things that appear asynchronously?**

- Before: Prefer queries that match how users and assistive tech find things: getByRole first, then getByLabelText, getByText, and getByTestId only as a last resort. getBy throws if nothing matches, queryBy returns null, so use queryBy to assert something is absent. For content that appears later, such as after a fetch, use findBy queries or waitFor, which retry until the element shows up, like await screen.findByText('Saved'). Using getByRole also pushes you to write accessible markup.
- After: Prefer getByRole first, then getByLabelText and getByText, and getByTestId only as a last resort. getBy throws if nothing matches, while queryBy returns null, so use queryBy to check something is absent. For content that appears later, use findBy or waitFor, like await screen.findByText('Saved').

**What does test coverage measure, and what are its limits?**

- Before: Coverage measures how much of your code runs during tests, usually as the percentage of lines, branches, functions and statements, reported by tools like Vitest's v8 or Istanbul coverage. Low coverage shows untested areas. But high coverage doesn't mean good tests: a test can run a line without asserting anything useful, and coverage can't tell you about missing tests for cases the code doesn't handle. Chasing 100% leads to weak tests written for the number. I use it to find gaps, with a reasonable threshold in CI, not as proof of quality.
- After: Coverage measures how much of your code runs during tests, as a percentage of lines or branches. Low coverage shows untested areas. But high coverage doesn't mean good tests, since a test can run a line without checking anything useful. I use it to find gaps, not as proof of quality.

## Testing React Apps and Express APIs (03-testing-react-apps-and-express-apis.md)

**How do you test an Express API endpoint?**

- Before: Use Supertest, which sends real HTTP requests to your app without starting a server. Export the Express app from one file and call listen() in another, so tests can import it: const res = await request(app).post("/api/users").send({ email: "a@b.com", password: "secret123" }); expect(res.status).toBe(201); expect(res.body.email).toBe("a@b.com"). Test the failures as well as the happy path, such as invalid input, missing auth and a missing record. request.agent(app) keeps cookies between requests, so you can log in once and then call protected routes.
- After: Use Supertest, which sends HTTP requests to your Express app without starting a server: const res = await request(app).post("/api/users").send({ email: "a@b.com" }); expect(res.status).toBe(201). Test the failures too, like invalid input, missing auth and a missing record.

**How do you keep API tests that use a database reliable?**

- Before: Run them against a separate test database, never development or production, chosen with an environment variable like DATABASE_URL in the test config. Reset the data between tests, by truncating tables in a beforeEach or by running each test inside a transaction that's rolled back, and create the rows each test needs in the test itself. That way tests don't depend on each other or on their order. Run migrations on the test database first, so its schema matches the app's.
- After: Run them against a separate test database, never development or production, chosen with an environment variable like DATABASE_URL. Reset the data between tests, by truncating tables in a beforeEach or rolling back a transaction, and create the rows each test needs inside that test. That way tests don't depend on each other or on their order.

**How do you test a React component that fetches data?**

- Before: Don't call the real API. Replace the network, either by mocking fetch (vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify(users)))) or, more realistically, with Mock Service Worker, which intercepts requests and returns the responses you define. Then test the three states the user can see: a loading indicator first, the data after it arrives (await screen.findByText("Ana")), and an error message when the request fails. Assert on what appears on screen, not on the component's state.
- After: Don't call the real API. Mock fetch (vi.spyOn(globalThis, "fetch")) or, more realistically, use Mock Service Worker, which intercepts requests and returns the responses you define. Then test the three states the user sees: a loading indicator, the data after it arrives (await screen.findByText("Ana")), and an error message when the request fails.

**How do you test a form with React Testing Library?**

- Before: Fill it in the way a user would: const user = userEvent.setup(); await user.type(screen.getByLabelText(/email/i), "a@b.com"); await user.click(screen.getByRole("button", { name: /sign up/i })). Then assert the result: that the onSubmit prop was called with the right values (expect(onSubmit).toHaveBeenCalledWith({ email: "a@b.com" })), or that a validation message appears when a field is empty. Finding fields by their label also checks that they're labeled properly.
- After: Fill it in like a user: await user.type(screen.getByLabelText(/email/i), "a@b.com"); await user.click(screen.getByRole("button", { name: /sign up/i })). Then assert that onSubmit was called with the right values, or that a validation message appears. Finding fields by label also checks they're labeled properly.

**How do you test a component that needs a router, context or other providers?**

- Before: Render it inside the same providers it has in the app, such as a MemoryRouter with initialEntries set to the URL you want, your AuthProvider and a query client. To avoid repeating that in every test, write a custom render helper, like renderWithProviders(ui, { route: "/sets/1", user: mockUser }), that wraps the component and passes test values. Then you can test cases like a protected page redirecting to the login page when there's no user.
- After: Render it inside the same providers it has in the app, such as a MemoryRouter with initialEntries set to the URL you want, plus your AuthProvider. To avoid repeating that, write a custom render helper like renderWithProviders(ui) that wraps the component. Then you can test cases like a protected page redirecting to login when there's no user.

**How do you test a custom hook?**

- Before: If the hook is used by one component, testing that component is often enough. To test the hook directly, use renderHook from React Testing Library: const { result } = renderHook(() => useCounter(0)); act(() => result.current.increment()); expect(result.current.count).toBe(1). Wrap anything that updates state in act, and use waitFor for async updates. If the hook needs context, pass a wrapper option with the provider.
- After: If the hook is used by one component, testing that component is often enough. To test the hook directly, use renderHook: const { result } = renderHook(() => useCounter(0)); act(() => result.current.increment()); expect(result.current.count).toBe(1). Wrap state updates in act, and pass a wrapper option if the hook needs a provider.

**How do you test code that uses timers or the current date?**

- Before: Use fake timers so the test doesn't actually wait: vi.useFakeTimers(), then vi.advanceTimersByTime(500) to fast-forward a debounce or a timeout, and vi.useRealTimers() afterwards. For dates, vi.setSystemTime(new Date("2026-01-15")) makes Date.now() return a fixed value, so things like "due tomorrow" give the same result every time. With user-event, pass the fake clock to it: userEvent.setup({ advanceTimers: vi.advanceTimersByTime }).
- After: Use fake timers so the test doesn't actually wait: vi.useFakeTimers(), then vi.advanceTimersByTime(500) to fast-forward a debounce or timeout, and vi.useRealTimers() afterwards. For dates, vi.setSystemTime(new Date("2026-01-15")) makes the current date fixed, so the result is the same every time.

**What should you avoid testing?**

- Before: Implementation details, like internal state, private functions or which hook a component uses, because those tests break when you refactor even though nothing changed for the user. Also skip third-party code, which the library already tests, as well as exact styles and trivial code with no logic. Spend your effort on behavior that would hurt if it broke: business rules, edge cases, error handling, permissions, and the main paths users take.
- After: Implementation details, like internal state or private functions, because those tests break on a refactor even though nothing changed for the user. Also skip third-party code, which the library already tests, and trivial code with no logic. Focus on behavior that would hurt if it broke: business rules, edge cases and error handling.

**Why are some tests flaky, and how do you fix them?**

- Before: A flaky test passes or fails without the code changing. Common causes: tests that share state or depend on running in a certain order; real network calls, real time or random data; and missing awaits, such as using getBy for something that appears later instead of findBy. An "update not wrapped in act" warning usually means a state update happened after the test stopped waiting. Fix the cause by resetting state in beforeEach, mocking the network and the time, and awaiting what the user would wait for. Don't just add retries or sleeps.
- After: A flaky test passes or fails without the code changing. Common causes are tests that share state or depend on order, real network calls or time, and missing awaits, like getBy instead of findBy for something that appears later. Fix the cause by resetting state, mocking, and awaiting properly, not by adding retries.

**What is test-driven development, and do you use it?**

- Before: TDD means writing a failing test first, then the simplest code that makes it pass, then refactoring while the test stays green, known as red, green, refactor. It makes you think about behavior before implementation and leaves you with tests by default. An honest junior answer: I don't always work strictly test-first, but I find it most useful for pure logic with clear inputs and outputs, and for bug fixes. When I fix a bug, I first write a test that reproduces it, so I know the fix works and the bug can't quietly come back.
- After: TDD means writing a failing test first, then the simplest code that makes it pass, then refactoring: red, green, refactor. An honest junior answer: I don't always work test-first, but I find it useful for pure logic and bug fixes, where I first write a test that reproduces the bug.

**What are snapshot tests, and when are they useful?**

- Before: A snapshot test saves the rendered output or a value to a file the first time it runs, then fails whenever later output is different: expect(container).toMatchSnapshot(), or toMatchInlineSnapshot() to keep it in the test file. They're quick to write, but large snapshots get approved without being read, and they fail on harmless markup changes. They're useful for small, stable outputs, like a formatted string or an error message object. For components, assertions about specific visible behavior are usually better.
- After: A snapshot test saves the rendered output to a file, then fails whenever later output differs: expect(container).toMatchSnapshot(). They're quick to write, but big snapshots get approved without being read and break on harmless changes. They suit small, stable outputs. For components, specific assertions are usually better.

**How can your tests catch accessibility problems?**

- Before: Querying with getByRole and getByLabelText already fails when a button has no accessible name or an input has no label. On top of that, tools built on axe, like vitest-axe or jest-axe, scan the rendered component for common problems: const results = await axe(container); expect(results).toHaveNoViolations(). eslint-plugin-jsx-a11y catches issues like missing alt text while you code. Automated checks find only part of the problems, so manual keyboard and screen reader checks are still needed.
- After: Querying with getByRole and getByLabelText already fails when a button has no accessible name or an input has no label. Tools like jest-axe or vitest-axe also scan a rendered component for common problems. Automated checks find only part of them, so manual keyboard and screen reader checks are still needed.

