# Set: Testing
Description: Test types and the testing pyramid, unit vs integration vs end-to-end, writing good tests, mocking, coverage, and testing React components with React Testing Library.

Q: What's the difference between unit, integration and end-to-end tests?
A: A unit test checks one small piece, like a function, in isolation. It's fast and pinpoints what broke. An integration test checks several real pieces working together, like a component with its API calls. An end-to-end test drives the whole app in a real browser. It gives the most confidence but is the slowest.

Q: What kinds of tests are used in frontend development, and how many of each should you write?
A: Static analysis (linting, TypeScript) catches errors without running code. Then unit tests, component tests with React Testing Library, and a few end-to-end tests with Playwright or Cypress. The testing pyramid says many unit tests and few E2E tests. Many frontend teams favor integration tests, since they give the best confidence for the cost.

Q: How do you write a good unit test, and what should one test verify?
A: A test should verify one behavior and fail for one reason. Structure it as arrange, act, assert: set up the input, call the code, check the result. Name it after the behavior, like returns 0 for an empty cart. Test the public output, not internal steps, cover edge cases like empty input and errors, and keep tests independent of each other.

Q: What is mocking in tests, and what's the difference between a mock, a stub and a fake?
A: Mocking replaces a real dependency, like a network call or the database, with a controlled stand-in so a test is fast and repeatable. A stub returns canned answers, a mock also records how it was called, and a fake is a simple working version, like an in-memory database. Don't over-mock, or the test only checks the mocks.

Q: What is React Testing Library, and what philosophy guides it?
A: React Testing Library tests components the way a user uses them. Its principle is that the more your tests resemble real usage, the more confidence they give. So you test what the user sees and does, like text and buttons, not internal state. That keeps tests passing when you refactor the internals.

Q: How do you write a basic test for a React component with React Testing Library?
A: Render the component, find elements the way a user would, interact, then assert on what's visible: render(<Counter />); await userEvent.click(screen.getByRole('button', { name: /increment/i })); expect(screen.getByText('Count: 1')).toBeInTheDocument(). Await user-event calls, and don't assert on component state.

Q: Which RTL queries should you prefer, and how do you test things that appear asynchronously?
A: Prefer getByRole first, then getByLabelText and getByText, and getByTestId only as a last resort. getBy throws if nothing matches, while queryBy returns null, so use queryBy to check something is absent. For content that appears later, use findBy or waitFor, like await screen.findByText('Saved').

Q: What does test coverage measure, and what are its limits?
A: Coverage measures how much of your code runs during tests, as a percentage of lines or branches. Low coverage shows untested areas. But high coverage doesn't mean good tests, since a test can run a line without checking anything useful. I use it to find gaps, not as proof of quality.
