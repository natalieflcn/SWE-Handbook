# Set: Debugging and Engineering Practice
Description: How to debug systematically, from unfamiliar errors to production-only bugs and slow code, plus everyday engineering practice: naming, code reviews, build vs buy, and joining a codebase.

Q: What is a stack trace, and how do you read one?
A: A stack trace lists the function calls that were active when an error happened, with file names and line numbers. Read the error message first, then find the first line in your own code, because that's usually where to start.

Q: Your code throws an error you have never seen before. What's your process?
A: I read the full message and stack trace and find the first line in my own code. Then I reproduce it reliably and use a debugger or logs to see where reality differs from my assumptions. If I'm still stuck, I search the exact error message and the docs.

Q: When is a debugger more effective than print statements, and when are prints fine?
A: A debugger is better when you need to step through logic, inspect many variables or see the call stack. Print statements are fine for quick checks and for timing issues where pausing would change the behavior. In production, logs are often all you have.

Q: The code worked yesterday and is broken today. How do you find which change broke it?
A: I start with what changed: git log and git diff, plus dependency updates, config or new data. If it isn't obvious, I use git bisect: I mark a bad and a known good commit, and Git tests the middle one each time until it finds the first bad commit.

Q: A user reports a bug you cannot reproduce. What are your next steps?
A: I ask for exact steps, browser or device, account and screenshots. Then I check logs and error tracking to see what failed. I try matching their environment and data. If I still can't reproduce it, I add logging and ask them to tell me if it happens again.

Q: How do you debug a problem that reproduces in production but not on your machine?
A: I compare the environments: configuration, versions, data and traffic. I check production logs and recent deployments to see when it started. Then I try to reproduce it locally with production-like config, without exposing real user data, and I never debug by changing the live server.

Q: Your code works locally but fails in CI. How do you investigate?
A: I read the CI log for the first real error, not the last line. Then I compare environments: Node or package versions, missing environment variables, and file names that differ only by case, since Linux is case sensitive. I try to match CI locally with a clean install.

Q: A function in your service is slow. How do you find out why before optimizing?
A: I measure first instead of guessing, using timing, logs or a profiler. The usual culprits are database queries (missing indexes, N+1 queries), then calls to other services. I fix the biggest cost, then measure again to confirm it helped.

Q: Why does naming matter, and how do you pick good names?
A: Names communicate intent, so good names make code explain itself. Use nouns for variables, verbs for functions and is or has prefixes for booleans, like isActive. Avoid vague names like data or temp, and follow the codebase's conventions.

Q: How do you decide between using a third-party library and writing it yourself?
A: I use a library for complex, well-solved problems like dates, authentication and cryptography, after checking it's maintained and fits my needs. I write it myself when the need is trivial, because every dependency adds upgrade work and security risk.

Q: What do you check before pushing code for review?
A: I test the change manually and run the tests, linter and type checks. I read my own diff as if I were the reviewer and remove debug logs and secrets. Then I write a clear pull request description of what changed, why and how to test it.

Q: What do you look for when reviewing someone else's pull request?
A: First, does it work and meet the requirements. Then, is it readable and consistent with the codebase, and does it have tests. When I comment, I'm specific and kind, and I separate must-fix issues from nitpicks so the author knows what blocks the merge.

Q: You join a large, unfamiliar codebase and need to add a feature. How do you approach it?
A: I read the README, get the project running and run the tests. Then I trace a similar existing feature from start to finish to see how the pieces fit, and follow the existing conventions. I start with a small change and ask specific questions after trying myself.

Q: What is technical debt, and how do you decide when to pay it down?
A: Technical debt is the future cost of a shortcut taken to ship quickly. Like financial debt, it charges interest: every change gets slower and riskier. I pay it down when it keeps slowing the team or causing bugs, in small steps alongside feature work.
