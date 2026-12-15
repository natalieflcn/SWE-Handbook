# Set: Testing React Apps and Express APIs
Description: Hands-on testing for a full-stack JavaScript app: API tests with Supertest and a test database, forms, data fetching, providers, hooks, timers, flaky tests, TDD, snapshots and accessibility checks.

Q: How do you test an Express API endpoint?
A: Use Supertest, which sends HTTP requests to your Express app without starting a server: const res = await request(app).post("/api/users").send({ email: "a@b.com" }); expect(res.status).toBe(201). Test the failures too, like invalid input, missing auth and a missing record.

Q: How do you keep API tests that use a database reliable?
A: Run them against a separate test database, never development or production, chosen with an environment variable like DATABASE_URL. Reset the data between tests, by truncating tables in a beforeEach or rolling back a transaction, and create the rows each test needs inside that test. That way tests don't depend on each other or on their order.

Q: How do you test a React component that fetches data?
A: Don't call the real API. Mock fetch (vi.spyOn(globalThis, "fetch")) or, more realistically, use Mock Service Worker, which intercepts requests and returns the responses you define. Then test the three states the user sees: a loading indicator, the data after it arrives (await screen.findByText("Ana")), and an error message when the request fails.

Q: How do you test a form with React Testing Library?
A: Fill it in like a user: await user.type(screen.getByLabelText(/email/i), "a@b.com"); await user.click(screen.getByRole("button", { name: /sign up/i })). Then assert that onSubmit was called with the right values, or that a validation message appears. Finding fields by label also checks they're labeled properly.

Q: How do you test a component that needs a router, context or other providers?
A: Render it inside the same providers it has in the app, such as a MemoryRouter with initialEntries set to the URL you want, plus your AuthProvider. To avoid repeating that, write a custom render helper like renderWithProviders(ui) that wraps the component. Then you can test cases like a protected page redirecting to login when there's no user.

Q: How do you test a custom hook?
A: If the hook is used by one component, testing that component is often enough. To test the hook directly, use renderHook: const { result } = renderHook(() => useCounter(0)); act(() => result.current.increment()); expect(result.current.count).toBe(1). Wrap state updates in act, and pass a wrapper option if the hook needs a provider.

Q: How do you test code that uses timers or the current date?
A: Use fake timers so the test doesn't actually wait: vi.useFakeTimers(), then vi.advanceTimersByTime(500) to fast-forward a debounce or timeout, and vi.useRealTimers() afterwards. For dates, vi.setSystemTime(new Date("2026-01-15")) makes the current date fixed, so the result is the same every time.

Q: What should you avoid testing?
A: Implementation details, like internal state or private functions, because those tests break on a refactor even though nothing changed for the user. Also skip third-party code, which the library already tests, and trivial code with no logic. Focus on behavior that would hurt if it broke: business rules, edge cases and error handling.

Q: Why are some tests flaky, and how do you fix them?
A: A flaky test passes or fails without the code changing. Common causes are tests that share state or depend on order, real network calls or time, and missing awaits, like getBy instead of findBy for something that appears later. Fix the cause by resetting state, mocking, and awaiting properly, not by adding retries.

Q: What is test-driven development, and do you use it?
A: TDD means writing a failing test first, then the simplest code that makes it pass, then refactoring: red, green, refactor. An honest junior answer: I don't always work test-first, but I find it useful for pure logic and bug fixes, where I first write a test that reproduces the bug.

Q: What are snapshot tests, and when are they useful?
A: A snapshot test saves the rendered output to a file, then fails whenever later output differs: expect(container).toMatchSnapshot(). They're quick to write, but big snapshots get approved without being read and break on harmless changes. They suit small, stable outputs. For components, specific assertions are usually better.

Q: How can your tests catch accessibility problems?
A: Querying with getByRole and getByLabelText already fails when a button has no accessible name or an input has no label. Tools like jest-axe or vitest-axe also scan a rendered component for common problems. Automated checks find only part of them, so manual keyboard and screen reader checks are still needed.
