# Set: Engineering Habits
Description: Short answers about how you write readable code, define done, write commits and pull requests, handle .gitignore and SEO, debug unreproducible bugs and read unfamiliar code.

Q: How do you make sure your code is understandable to other developers?
A: Clear names, small focused functions, consistent style (ESLint and Prettier), comments that explain why if necessary. I write code so that I can understand it when I come back in a couple months.

Q: What does done mean to you when you finish a feature?
A: It meets the acceptance criteria, has been tested, passes CI, handles edge cases and errors, is accessible, has been reviewed and merged.

Q: What makes a good Git commit message?
A: A short, subject line and, then, if needed, a body explaining why. Each commit is one focused change.

Q: What is a pull request and what should a good description include?
A: A PR description should include: what changed and why, how to test it, a link to the ticket, screenshots for UI changes, anything reviewers should focus on, anything that is unfinished. Keep PRs small.

Q: What is the purpose of a .gitignore file?
A: .gitignore lists files Git shouldn't track: .env and secrets, node_modules/. If a secret was ever committed, rotate it.

Q: How do you code when search engine optimization (SEO) is a priority?
A: Semantic HTML and a logical heading order, unique titles and meta descriptions per page, descriptive alt text, clean URLs.

Q: How do you approach a bug you cannot reproduce locally?
A: Ask for steps, device, browser, account, and time. Check logs and error tracking for that user and time, compare their environment and data with mine, and try different conditions (browser, slow network). Add targeted logging if needed and keep the reporter updated.

Q: How do you approach understanding an unfamiliar codebase on your first day?
A: Read the README and get it running locally. Find the entry point, then trace one existing feature end to end. Use git log and search to see conventions, make a small first change, ask questions after trying to figure it out myself.
