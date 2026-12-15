# Set: Branching, Merging and Team Workflow
Description: Branches, merge vs rebase, conflicts, the feature-branch and pull request workflow, code review, forks, tags, versioning and branching strategies.

Q: What are branches, and why do teams use them?
A: A branch is a lightweight pointer to a commit, so creating one is cheap. Teams use branches to work on a feature or fix without breaking main or blocking each other. Finished work is merged back, usually through a pull request.

Q: How do you create and switch branches?
A: git switch -c feature/login creates a branch and moves onto it. git switch main moves to an existing one. The older git checkout -b feature/login does the same and still works everywhere. Commit or stash your changes first if they would conflict with the other branch.

Q: How do you publish a new local branch to the remote?
A: Run git push -u origin feature/login. The branch is created on origin, and -u (--set-upstream) links your local branch to it. After that, plain git push and git pull work on that branch without extra arguments, and git status can tell you if you're ahead or behind. Without -u, Git will ask you to set the upstream the first time.

Q: How do you delete a branch once it's merged?
A: git branch -d feature/login deletes the local branch, and refuses if it has unmerged commits. git branch -D forces it. To delete it on the remote, run git push origin --delete feature/login. Deleting a merged branch loses no history.

Q: What's the difference between merging and rebasing?
A: Merge joins two branches with a merge commit and keeps the real history. Rebase replays your commits on top of another branch, giving a straight, linear history. Never rebase commits others have already pulled, because it rewrites history.

Q: What is a fast-forward merge?
A: It happens when the target branch has no new commits since you branched, so Git just moves its pointer forward to your latest commit and creates no merge commit. If both branches have new commits, Git makes a merge commit instead.

Q: What is a merge conflict, and how do you resolve it?
A: A merge conflict happens when two branches change the same lines, so Git can't decide which version to keep. Git marks the spot in the file. I open it, choose or combine the right code, remove the markers, then add and commit the file.

Q: How do you keep a feature branch up to date with main?
A: Fetch, then either merge origin/main into your branch or rebase your branch onto it. Merging is safe and keeps history as it happened. Rebasing gives a cleaner linear history but rewrites your commits, so you need git push --force-with-lease afterwards if the branch was already pushed. Do this often to keep conflicts small.

Q: How do you compare two branches, and see what changed on your branch?
A: git diff main feature compares the two branch tips directly. If main has moved on, that also shows main's new work as if you had removed it. To see only what your branch added, use git diff main...feature. git log main..feature lists the commits on your branch that aren't on main.

Q: What is a pull request, and what does the feature-branch workflow look like?
A: A pull request asks to merge one branch into another and gives the team a place to review the change. In the feature-branch workflow, you create a branch off main, commit, push and open a PR. After review and passing checks, it's merged and the branch deleted.

Q: What do you look for in a code review, and how do you take feedback?
A: Check correctness, edge cases, readability, tests, security issues such as unvalidated input or leaked secrets, and fit with the codebase. Keep PRs small so they can be reviewed well. Comment on the code, not the person, and explain why. As an author, answer every comment, push fixes, and ask when something is unclear instead of arguing.

Q: What is a fork, and how does it differ from a branch or a clone?
A: A fork is your own copy of someone else's repository on the hosting service, used in open source when you can't push to the original. You clone your fork, work on a branch, push it, and open a PR back to the original, which is often named upstream. A branch lives inside one repository. A clone is a local copy.

Q: What are Git tags, and how do you create one?
A: A tag is a fixed label on a specific commit, usually marking a release like v1.0.0. Unlike a branch, it doesn't move. Create one with git tag -a v1.0.0 -m "Initial release". Tags aren't pushed by default, so use git push origin v1.0.0.

Q: How should you manage versions of a project in Git? Why not use V1 and V2 folders?
A: Git history already is the version history. Copying the project into V1 and V2 folders duplicates code and loses history. Instead, tag each release, like v1.0.0, and optionally keep a release branch for patches.

Q: What are common branching strategies?
A: Feature branching uses short-lived branches off main that merge through pull requests, and it's the common default. Git Flow adds develop, release and hotfix branches. Trunk-based development merges small changes to main very often.
