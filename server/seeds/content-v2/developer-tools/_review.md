# developer-tools: before and after

37 answers changed, 20 left as they were (not listed).

## Git Basics and the Commit Workflow (01-git-basics-and-commit-workflow.md)

**What's the difference between Git and GitHub?**

- Before: Git is a distributed version control system that runs on your machine and tracks changes to files as a history of commits. GitHub is a hosting service built around Git repositories. It adds a shared remote, pull requests, code review, issues and CI. GitLab and Bitbucket do the same job. You can use Git without GitHub, but not GitHub without Git.
- After: Git is a distributed version control system that runs on your machine and tracks changes to files as a history of commits. GitHub is a hosting service for Git repositories that adds a shared remote, pull requests, code review and issues. You can use Git without GitHub, but not GitHub without Git.

**What are the working directory, the staging area and the repository?**

- Before: The working directory holds the files you edit. The staging area (index) holds the changes you've picked for the next commit. The repository, stored in the .git folder, holds committed snapshots. Changes flow from the working directory, through git add into the staging area, then through git commit into the repository. Staging lets you build focused commits, for example a bug fix without the unrelated edits in the same file.
- After: The working directory holds the files you edit. The staging area holds the changes you've picked for the next commit. The repository, in the .git folder, holds committed snapshots. Staging lets you build focused commits, like a bug fix without unrelated edits.

**How do you stage and commit only some of your changes?**

- Before: Stage exactly what you want with git add file, or git add -p to pick individual hunks inside a file, then run git commit -m "message". git add . stages everything in the current folder, which is quick but easy to misuse. git commit -am "message" stages all changes to already-tracked files and commits in one step, but it skips new untracked files, so a new file can be left out by mistake.
- After: Stage exactly what you want with git add file, or git add -p to pick parts of a file, then run git commit -m "message". Be careful with git add ., which stages everything in the folder, including things you didn't mean to.

**What's the difference between git diff, git diff --staged and git diff HEAD?**

- Before: Plain git diff shows changes in your working directory that aren't staged yet. git diff --staged (also written --cached) shows what's staged and will go into the next commit. git diff HEAD compares your working directory, staged and unstaged together, against the last commit. Add a file name to limit the output. Untracked files don't appear in any of them until you git add them.
- After: Plain git diff shows unstaged changes in your working directory. git diff --staged shows what's staged for the next commit. git diff HEAD compares both against the last commit. Untracked files don't appear until you git add them.

**How do you read the commit history?**

- Before: git log lists commits, newest first. git log --oneline shows one line per commit with a short hash and message, and adding --graph --all draws how branches diverge and merge. Useful filters are git log -p for the changes in each commit, --author=name, and git log file to see the history of one file. git show hash displays a single commit.
- After: git log lists commits, newest first. git log --oneline shows one line per commit, and adding --graph --all draws how branches diverge and merge. git log -p shows the changes in each commit, and git show hash displays a single commit.

**What's the difference between git fetch and git pull?**

- Before: git fetch downloads new commits and updates remote-tracking branches like origin/main, but doesn't touch your working files or current branch. git pull is a fetch followed by a merge into your current branch, for example git pull origin main. Depending on the pull.rebase setting or the --rebase flag, it rebases your commits on top instead of creating a merge commit. Fetch first when you want to inspect changes before combining them.
- After: git fetch downloads new commits and updates remote-tracking branches like origin/main, but doesn't touch your working files or current branch. git pull is a fetch followed by a merge into your current branch. Fetch first when you want to inspect changes before combining them.

**What is .gitignore and what should go in it?**

- Before: .gitignore lists file patterns Git should not track. Typical entries are node_modules/, build output like dist/, .env files with secrets, logs and OS or editor files such as .DS_Store. It keeps the repo small and stops machine-specific or sensitive files from being committed. It only affects untracked files. For a file already tracked, run git rm --cached file first.
- After: It lists file patterns Git should not track, like node_modules/, dist/, .env files with secrets and OS files such as .DS_Store. That keeps the repo small and stops sensitive files being committed. It doesn't affect files already tracked.

## Branching, Merging and Team Workflow (02-branching-merging-and-team-workflow.md)

**What are branches, and why do teams use them?**

- Before: A branch is a lightweight movable pointer to a commit, so creating one is cheap and instant. Teams use branches to isolate work, such as a feature or bug fix, without breaking the main branch or blocking each other. Finished work is merged back, usually through a pull request, so main stays stable and deployable. git branch lists your local branches and marks the current one.
- After: A branch is a lightweight pointer to a commit, so creating one is cheap. Teams use branches to work on a feature or fix without breaking main or blocking each other. Finished work is merged back, usually through a pull request.

**How do you create and switch branches?**

- Before: git switch -c feature/login creates a branch and moves onto it. git switch main moves to an existing one. The older git checkout -b feature/login does the same and still works everywhere. git switch was added to split the overloaded checkout command into clearer parts, the other being git restore for files. Commit or stash your changes first if they would conflict with the other branch.
- After: git switch -c feature/login creates a branch and moves onto it. git switch main moves to an existing one. The older git checkout -b feature/login does the same and still works everywhere. Commit or stash your changes first if they would conflict with the other branch.

**How do you delete a branch once it's merged?**

- Before: git branch -d feature/login deletes the local branch, and refuses if it has commits that aren't merged. git branch -D forces the deletion and loses those commits from view. To remove it on the remote, run git push origin --delete feature/login. Most hosts also offer a delete button after a pull request is merged. Deleting a merged branch loses no history.
- After: git branch -d feature/login deletes the local branch, and refuses if it has unmerged commits. git branch -D forces it. To delete it on the remote, run git push origin --delete feature/login. Deleting a merged branch loses no history.

**What's the difference between merging and rebasing?**

- Before: Merge joins two branches with a merge commit and keeps the real history, including where branches diverged. Rebase, as in git rebase main, replays your commits on top of another branch as new commits, giving a straight, linear history with no merge commit. Never rebase commits that others have already pulled, because it rewrites history and breaks their copies. Rebase your own local feature branch, then merge.
- After: Merge joins two branches with a merge commit and keeps the real history. Rebase replays your commits on top of another branch, giving a straight, linear history. Never rebase commits others have already pulled, because it rewrites history.

**What is a fast-forward merge?**

- Before: A fast-forward happens when the target branch has no new commits since you branched, so Git just moves its pointer forward to your latest commit. No merge commit is created. If both branches have new commits, Git creates a merge commit instead. git merge --no-ff forces a merge commit even when a fast-forward is possible, which keeps the feature visible in history.
- After: It happens when the target branch has no new commits since you branched, so Git just moves its pointer forward to your latest commit and creates no merge commit. If both branches have new commits, Git makes a merge commit instead.

**What is a merge conflict, and how do you resolve it?**

- Before: A conflict happens when two branches change the same lines, or one edits a file the other deleted, so Git can't decide which version to keep. Git marks the file with <<<<<<<, ======= and >>>>>>> markers. You open the file, choose or combine the correct code, remove the markers, then git add the file and finish with git commit (or git rebase --continue). Run the tests afterwards. git merge --abort backs out.
- After: A merge conflict happens when two branches change the same lines, so Git can't decide which version to keep. Git marks the spot in the file. I open it, choose or combine the right code, remove the markers, then add and commit the file.

**How do you compare two branches, and see what changed on your branch?**

- Before: git diff main feature compares the two branch tips directly. If main has moved on, that output also shows main's new work as if you had removed it. To see only what your branch added since it split off, use the three-dot form, git diff main...feature, which compares against the common ancestor. git log main..feature lists the commits that are on your branch but not on main.
- After: git diff main feature compares the two branch tips directly. If main has moved on, that also shows main's new work as if you had removed it. To see only what your branch added, use git diff main...feature. git log main..feature lists the commits on your branch that aren't on main.

**What is a pull request, and what does the feature-branch workflow look like?**

- Before: A pull request (PR) asks to merge one branch into another and gives the team a place to review and discuss the change. In the feature-branch workflow, main stays stable and all work happens on separate branches. Pull the latest main, create a branch with git switch -c, commit, push with git push -u origin, open a PR, let CI and reviewers check it, push fixes, then merge and delete the branch. Many teams protect main so it only accepts reviewed PRs with passing checks.
- After: A pull request asks to merge one branch into another and gives the team a place to review the change. In the feature-branch workflow, you create a branch off main, commit, push and open a PR. After review and passing checks, it's merged and the branch deleted.

**What are Git tags, and how do you create one?**

- Before: A tag is a fixed label on a specific commit, usually marking a release like v1.0.0. Unlike a branch it doesn't move. git tag -a v1.0.0 -m "Initial release" creates an annotated tag, which stores the author, date and message. A plain git tag v1.0.0 makes a lightweight one. Tags aren't pushed by default, so run git push origin v1.0.0 or git push --tags.
- After: A tag is a fixed label on a specific commit, usually marking a release like v1.0.0. Unlike a branch, it doesn't move. Create one with git tag -a v1.0.0 -m "Initial release". Tags aren't pushed by default, so use git push origin v1.0.0.

**How should you manage versions of a project in Git? Why not use V1 and V2 folders?**

- Before: Git history is the version history, so don't copy the project into V1 and V2 folders. That duplicates code, loses blame and history, and makes fixes hard to share. Tag each release, such as v1.0.0, and optionally keep a long-lived release branch like release/1.x for patches. Versioned API URLs like /api/v1 are a separate matter, handled as routes in the code.
- After: Git history already is the version history. Copying the project into V1 and V2 folders duplicates code and loses history. Instead, tag each release, like v1.0.0, and optionally keep a release branch for patches.

**What are common branching strategies?**

- Before: Feature branching has short-lived branches off main that merge through PRs, and it's the common default (GitHub Flow). Git Flow adds develop, release and hotfix branches for scheduled releases. Trunk-based development has everyone merge small changes to main very often, using feature flags. Simpler strategies with short-lived branches cause fewer painful merges.
- After: Feature branching uses short-lived branches off main that merge through pull requests, and it's the common default. Git Flow adds develop, release and hotfix branches. Trunk-based development merges small changes to main very often.

## Undoing Changes and Rewriting History (03-undoing-changes-and-history.md)

**How do you discard uncommitted changes to a file, and can you get them back?**

- Before: Run git restore file, which resets the file in your working directory to the last staged or committed version. Work that was never staged or committed can't be recovered by Git, so check git diff first. The older command is git checkout -- file. To discard everything tracked, use git restore . and remove untracked files with git clean, which also can't be undone.
- After: Run git restore file. It puts the file back to the staged version, or to the last commit if nothing was staged. Changes that were never staged or committed can't be recovered, so check git diff first. The older command is git checkout -- file.

**When would you use git commit --amend, and when shouldn't you?**

- Before: git commit --amend replaces the most recent commit, so you can fix its message or add a forgotten file by staging it first. It creates a new commit with a new hash, so it rewrites history. It's fine for a commit that is still local. After you've pushed, amending forces a push with git push --force-with-lease and can break teammates who pulled it, so make a new commit or use revert instead.
- After: git commit --amend replaces the most recent commit, so you can fix its message or add a forgotten file. It creates a new commit hash, so it rewrites history. Use it only on local commits. After pushing, make a new commit instead.

**What do git reset --soft, --mixed and --hard do?**

- Before: All three move the current branch back to an earlier commit, such as git reset HEAD~1. They differ in what happens to your changes. --soft keeps them staged. --mixed, the default, unstages them but keeps the files as they are. --hard also discards them from the working directory, which is destructive for uncommitted work. Committed work dropped by --hard can often still be found through the reflog.
- After: All three move the current branch back to an earlier commit, such as git reset HEAD~1. They differ in what happens to your changes. --soft keeps them staged. --mixed, the default, unstages them but keeps the files as they are. --hard also discards them from the working directory, which is destructive for uncommitted work.

**What's the difference between git revert and git reset?**

- Before: git revert creates a new commit that does the opposite of an earlier commit and leaves history intact, so it's safe on shared branches. git reset moves the branch pointer back, which rewrites history. Use revert for commits that are already pushed and reset for cleaning up local commits. Reverting a merge commit needs the -m flag to choose which parent to keep.
- After: git revert creates a new commit that does the opposite of an earlier commit and leaves history intact, so it's safe on shared branches. git reset moves the branch pointer back, which rewrites history. Use revert for commits that are already pushed and reset for cleaning up local commits.

**How would you undo a bad commit that's already on main?**

- Before: Use git revert hash, then push the new commit. It adds a commit that cancels the change, so nobody's history breaks and the undo shows in the log. Rewriting main with reset and a force push would break everyone who already pulled it, and protected branches usually block it. If the commit contained a secret, reverting isn't enough, because the secret stays in history.
- After: Use git revert hash, then push the new commit. It adds a commit that cancels the change, so nobody's history breaks. Resetting main and force pushing would break everyone who already pulled it.

**What is a detached HEAD, and how do you get out of it?**

- Before: Detached HEAD means HEAD points straight at a commit instead of a branch. It happens when you check out a commit hash, a tag or a remote branch. You can look around and commit, but those commits belong to no branch and can be lost once you switch away. To keep them, run git switch -c new-branch. To leave without keeping anything, run git switch main.
- After: Detached HEAD means HEAD points straight at a commit instead of a branch, for example after checking out a commit hash or tag. Commits made there belong to no branch. To keep them, run git switch -c new-branch. Otherwise, git switch main.

**How would you find which commit introduced a bug?**

- Before: Start with git blame file to see who last changed each line, and git log -p to read the changes. For a bug with no obvious source, use git bisect. You mark a bad commit and a known good one, and Git binary-searches between them, checking out the midpoint each time. You say good or bad until it names the first bad commit, in about log2(n) steps.
- After: Start with git blame file to see who last changed each line, and git log -p to read the changes. For a bug with no obvious source, use git bisect. You mark a bad commit and a known good one, and Git checks out commits in between, halving the range each time, until you say good or bad and it names the first bad commit.

**What do you do if you accidentally commit a secret?**

- Before: Treat the secret as compromised and rotate it right away: revoke the key and issue a new one. Deleting it in a later commit isn't enough, because it stays in history and in any clones. Then remove it from history with git filter-repo or BFG if needed, force push, and add the file to .gitignore. Rotating comes first.
- After: Treat the secret as compromised and rotate it right away: revoke the key and issue a new one. Deleting it in a later commit isn't enough, because it stays in history and in any clones. Then remove it from history if needed and add the file to .gitignore. Rotating comes first.

## Postman and API Testing (04-postman-and-api-testing.md)

**What is Postman, and why use it when building an API?**

- Before: Postman is an API client for sending HTTP requests and inspecting responses without building a frontend. You can test endpoints as you write them, set headers, bodies and auth, save requests in collections, write automated checks and generate documentation. Alternatives like Insomnia, Bruno and Thunder Client work the same way, and curl does it from the terminal.
- After: Postman is an API client for sending HTTP requests and inspecting responses without building a frontend. You can test endpoints as you write them, set headers, bodies and auth, and save requests in collections. Insomnia and curl do similar jobs.

**What is an environment in Postman, and why use one?**

- Before: An environment is a named set of variables for one context, such as development, staging or production. The usual variable is the base URL, plus things like tokens. Requests refer to it as {{URL}}, and switching the active environment changes every request at once, so you don't edit hundreds of URLs by hand when moving between localhost and production.
- After: An environment is a named set of variables for one context, such as development or production. The usual one is the base URL, used as {{URL}} in requests. Switching environments changes every request at once, so you don't edit URLs by hand.

**What variable scopes does Postman have, and which should you use?**

- Before: Postman has global, collection, environment, data (runner) and local scopes. The narrowest scope wins when names collide. Use environment variables for values that change between deployments, like the base URL and tokens, and collection variables for values shared by one API. Globals are easy to overuse and can hide conflicts.
- After: Postman has global, collection, environment and local scopes, and the narrowest scope wins when names collide. Use environment variables for values that change between deployments, like the base URL and tokens, and collection variables for values shared by one API. Globals are easy to overuse.

**How do you log in once and reuse the token in every request?**

- Before: Add a script to the login request's post-response script (called the Tests tab in older versions) that saves the token: pm.environment.set("jwt", pm.response.json().token). Protected requests then use {{jwt}} for auth. Every login refreshes the variable automatically, so you never copy and paste tokens, and they never end up hard-coded in saved requests.
- After: Add a post-response script to the login request that saves the token: pm.environment.set("jwt", pm.response.json().token). Protected requests then use {{jwt}} for auth. Each login refreshes it, so you never copy and paste tokens.

**What if your API sends the JWT in a cookie instead of the response body?**

- Before: Postman keeps a cookie jar per domain and sends cookies back automatically, so after login a protected request may work without any Authorization header. You can view them under Cookies. If the API accepts both, remember that a cookie is sent without you choosing to, so a stale cookie can hide a missing header. Clear cookies when testing auth failures.
- After: Postman keeps cookies per domain and sends them back automatically, so after login a protected request may work without any Authorization header. You can view them under Cookies. Clear cookies when testing auth failures, because a stale cookie can hide a missing header.

**How do you organize a collection?**

- Before: Group requests into folders by resource, such as Auth, Users and Orders, and name each request by what it does, like Create order. Put shared auth, headers and variables on the collection or folder. Order the requests so a flow reads top to bottom, for example signup, then login, then protected calls. Add descriptions to each request, which also feed the documentation.
- After: Group requests into folders by resource, such as Auth, Users and Orders, and name each request by what it does, like Create order. Put shared auth and variables on the collection. Order requests so a flow reads top to bottom, like signup, login, then protected calls.

**Why is API documentation important?**

- Before: Documentation tells teammates and outside developers how to use the API without reading the code: the endpoints, methods, parameters, auth, example requests and responses, and error formats. It speeds up onboarding and cuts down on questions. It must be kept up to date, so generating it from a collection or an OpenAPI spec is better than writing it by hand.
- After: It tells teammates and outside developers how to use the API without reading the code: endpoints, parameters, auth, and example requests and responses. It speeds up onboarding. It must be kept up to date, so generating it from a collection or OpenAPI spec beats writing it by hand.

**How do you publish API documentation without leaking secrets?**

- Before: Remove real passwords, tokens and API keys from saved requests and use variables instead. Keep secrets in the current value of an environment variable, which stays local, and leave the initial value empty or fake, since the initial value is shared. Don't publish the environment with real values. Show the public production URL in the docs, and add a clear description to every request.
- After: Remove real passwords, tokens and API keys from saved requests and use variables instead. Keep secrets in an environment variable's current value, which stays local, and leave the initial value empty or fake, since that one is shared. Don't publish the environment with real values.

**What does published Postman documentation give you beyond a plain description?**

- Before: It gives a public, shareable web page generated from the collection. It shows each request with example responses and code snippets in several languages, such as cURL, JavaScript fetch and Python. It can include a Run in Postman button so readers can import the collection and try it. It updates as you change the collection, so check what's visible before each publish.
- After: It gives a public web page generated from the collection, showing each request with example responses and code snippets in languages like cURL and JavaScript. It updates as you change the collection, so check what's visible before each publish.

## Frontend Component Workflow (05-frontend-component-workflow.md)

**What is Storybook, and how does it help frontend teams?**

- Before: Storybook is a tool for building and documenting UI components in isolation, outside the app. A story renders a component in one specific state, such as loading, error or disabled, so you can develop each state without reproducing it in the full app. Teams use it to review components with designers, run visual and accessibility tests, and keep living documentation of the component library.
- After: Storybook is a tool for building UI components in isolation, outside the app. A story renders a component in one state, like loading, error or disabled, so you can develop each state easily. Teams also use it as living documentation of the component library.

**You receive a Figma design for a responsive dashboard card. How would you turn it into a React component?**

- Before: Inspect the design first: layout, spacing, typography, colors and states such as hover, loading and empty. Identify the reusable pieces and the data they need as props. Build semantic, accessible HTML first, then style it with CSS variables or Tailwind tokens. Make it responsive, mobile-first, at the design's breakpoints. Cover edge cases like long text and missing data, compare it against the design, then add a Storybook story and tests.
- After: Inspect the design for layout, spacing, colors and states like hover and empty. Identify the reusable pieces and the props they need. Build semantic, accessible HTML first, then style it and make it responsive, mobile-first. Handle edge cases like long text, then compare it to the design.

