# Set: Git Basics and the Commit Workflow
Description: Git vs GitHub, the three areas, clone, status, add, commit, diff, log, push, pull and fetch, plus what to keep out of a repo with .gitignore.

Q: What's the difference between Git and GitHub?
A: Git is a distributed version control system that runs on your machine and tracks changes to files as a history of commits. GitHub is a hosting service for Git repositories that adds a shared remote, pull requests, code review and issues. You can use Git without GitHub, but not GitHub without Git.

Q: What are the working directory, the staging area and the repository?
A: The working directory holds the files you edit. The staging area holds the changes you've picked for the next commit. The repository, in the .git folder, holds committed snapshots. Staging lets you build focused commits, like a bug fix without unrelated edits.

Q: How do git init and git clone differ?
A: git init turns the current folder into a new, empty repository with no remote. git clone downloads a full copy of an existing remote repository, with all files and history, and sets up a remote called origin pointing at the source. You use init to start a project and clone the first time you get a project that already exists.

Q: What is HEAD in Git?
A: HEAD is a pointer to the commit you currently have checked out. Normally it points to a branch name, and that branch points to its latest commit, so a new commit moves the branch and HEAD along with it. Many commands use it as a shortcut: HEAD means the latest commit, HEAD~1 is its parent, and git diff HEAD compares against it.

Q: How do you see the current state of your working directory and staging area?
A: Run git status. It shows the current branch, whether it's ahead of or behind its remote branch, and three groups of files: staged changes ready to commit, modified files not yet staged, and untracked files Git doesn't know about. It's the first command to run before committing, because it shows what will and won't be included.

Q: How do you stage and commit only some of your changes?
A: Stage exactly what you want with git add file, or git add -p to pick parts of a file, then run git commit -m "message". Be careful with git add ., which stages everything in the folder, including things you didn't mean to.

Q: What makes a good commit message?
A: A short summary line of about 50 characters in the imperative mood, such as "Fix login redirect for expired sessions". If needed, leave a blank line and explain why the change was made, because the diff already shows what changed. Keep each commit to one logical change. That makes history easy to read, review, revert and search.

Q: What's the difference between git diff, git diff --staged and git diff HEAD?
A: Plain git diff shows unstaged changes in your working directory. git diff --staged shows what's staged for the next commit. git diff HEAD compares both against the last commit. Untracked files don't appear until you git add them.

Q: How do you read the commit history?
A: git log lists commits, newest first. git log --oneline shows one line per commit, and adding --graph --all draws how branches diverge and merge. git log -p shows the changes in each commit, and git show hash displays a single commit.

Q: What's the difference between git commit and git push?
A: git commit saves a snapshot to your local repository only. Nobody else sees it. git push uploads your local commits on a branch to a remote such as origin, so teammates can pull them and a pull request can be opened. You can make many commits offline and push when you're ready.

Q: What's the difference between git fetch and git pull?
A: git fetch downloads new commits and updates remote-tracking branches like origin/main, but doesn't touch your working files or current branch. git pull is a fetch followed by a merge into your current branch. Fetch first when you want to inspect changes before combining them.

Q: What is .gitignore and what should go in it?
A: It lists file patterns Git should not track, like node_modules/, dist/, .env files with secrets and OS files such as .DS_Store. That keeps the repo small and stops sensitive files being committed. It doesn't affect files already tracked.

Q: Why shouldn't you commit node_modules or .env files?
A: node_modules is huge and can be recreated from package.json and the lockfile with npm install, so committing it bloats the repo and causes noisy diffs. .env holds secrets like API keys and database passwords, and anyone with repo access, or the public if it's open, could read them. Commit a .env.example with the variable names but no real values.
