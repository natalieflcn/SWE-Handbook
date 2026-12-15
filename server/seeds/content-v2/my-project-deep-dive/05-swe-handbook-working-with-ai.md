# Set: SWE Handbook: Working with AI
Description: Deep-dive answers on how I built SWE Handbook with Claude Code: what I delegated, how I reviewed and verified its work, the context and guardrails I set up, and where it went wrong.

Q: How did you use AI while building SWE Handbook?
A: I used Claude Code, an AI coding agent in my terminal and editor, as a pair programmer. I made the product and design decisions, and Claude wrote most of the code in small pieces that I reviewed and approved one at a time. The AI did most of the typing, while I owned the decisions, the review and what got committed.

Q: How do you make sure code an AI wrote for SWE Handbook is actually correct?
A: I don't treat it as done because it looks right. I review in small slices and ask why when I don't understand something. After every change the type checker, linter and most affected tests run. Tests use expected values I worked out myself, like dashboard totals by hand, and I check every feature in the browser.

Q: How did you give the AI context about SWE Handbook so it didn't start from scratch each session?
A: I kept the project's knowledge in files the AI reads at the start of a session. A CLAUDE.md holds the working rules, a project overview holds the stack and domain rules, and a recap file covers what was built, the decisions and what's next. Every session starts from the same understanding, and it doubles as documentation for me.

Q: Tell me about a time the AI was wrong while you built SWE Handbook. How did you catch it?
A: During deployment, the API crashed on Vercel. Claude's first guess was missing environment variables, but the runtime log showed a module-loading error. Its next suggestion sounded reasonable but the next deploy showed the same error, so we ran the production build locally and found Vercel was deploying my old compiled files with package.json in the wrong folder. I treat an AI's explanation as a hypothesis until a log or reproduction confirms it.

Q: How did you use AI agents for testing in SWE Handbook?
A: I set up two agents. A test-writer agent on a cheaper model wrote large batches of tests from a tight brief. A test-runner agent on a stronger model independently reviewed risky phases like login and saving tests. A hook let both write only test files, and the runner only reported code bugs to me instead of fixing them.

Q: How did you use AI to create the flashcard content for SWE Handbook?
A: My own Quizlet sets were messy: duplicates, outdated answers and inconsistent wording. I wrote an agent that handles one subject at a time: it removes duplicates, fact-checks answers, rewrites cards in interview style and groups them into sets of at most 30. Anything it wasn't sure about, it logged for me to decide, and I reviewed the results.

Q: What guardrails did you put on the AI while building SWE Handbook?
A: Some were automatic: a hook runs Prettier and ESLint on every file the AI edits, and another only lets the test agents write test files. Some were rules, like never run the seed script against production. And some were process: I commit and push myself, every decision goes past me, and secrets stay with me.

Q: What did you deliberately not hand over to AI on SWE Handbook?
A: The decisions. The product rules were mine, like no redirects after a rename, the 30-card cap and the scoring scale, and so were the architecture choices: frontend-first, raw SQL, and cookies instead of localStorage. I also kept the final review, committing, and anything involving credentials. My personal interview answers are in my own words.

Q: How did you keep AI costs and wasted effort down on SWE Handbook?
A: Running test agents after every change used a lot of tokens and slowed me down, so I changed the rule. Tests are now written only when I ask, in batches, and after each change the AI only runs the type checker, linter and most affected tests. I also used a cheaper model for repetitive test batches and a stronger one only for reviews.

Q: If an interviewer asks whether AI wrote SWE Handbook, how do you answer honestly?
A: I'd say yes, AI wrote a lot of the code, and I'd be specific. I designed the app, made the product and architecture decisions, and reviewed every change before accepting it. I can explain any part, like why the scores are SQL views. The hard part isn't generating code, it's knowing what to build and judging whether the output is right.

Q: How do you decide whether to trust an AI suggestion?
A: It depends on how costly a mistake would be and how easy it is to check. A small refactor covered by the type checker and tests, I check quickly. For auth, permissions or saving scores, I read it closely and want tests with expected values I worked out myself. I have to be able to defend every line in an interview.

Q: What did you learn about working with AI from building SWE Handbook?
A: The quality of the output depends on the quality of the context and the review. With clear rules, a current recap and a tight brief, its work was consistent, but when it was guessing, like in the deployment bug, it was confidently wrong. I also learned to break work into small pieces, because big changes are harder to check.
