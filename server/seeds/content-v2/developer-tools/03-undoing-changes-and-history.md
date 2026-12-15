# Set: Undoing Changes and Rewriting History
Description: Discarding and unstaging changes, amend, reset modes, revert, stash, cherry-pick, reflog, detached HEAD, finding bugs with blame and bisect, and handling a leaked secret.

Q: How do you discard uncommitted changes to a file, and can you get them back?
A: Run git restore file. It puts the file back to the staged version, or to the last commit if nothing was staged. Changes that were never staged or committed can't be recovered, so check git diff first. The older command is git checkout -- file.

Q: How do you unstage a file without losing your edits?
A: Run git restore --staged file. The file leaves the staging area, but your changes stay in the working directory, so it's safe. The older equivalent is git reset HEAD file. Use it when git add picked up a file you didn't want in the next commit, such as a debug file or an unrelated edit.

Q: When would you use git commit --amend, and when shouldn't you?
A: git commit --amend replaces the most recent commit, so you can fix its message or add a forgotten file. It creates a new commit hash, so it rewrites history. Use it only on local commits. After pushing, make a new commit instead.

Q: What do git reset --soft, --mixed and --hard do?
A: All three move the current branch back to an earlier commit, such as git reset HEAD~1. They differ in what happens to your changes. --soft keeps them staged. --mixed, the default, unstages them but keeps the files as they are. --hard also discards them from the working directory, which is destructive for uncommitted work.

Q: What's the difference between git revert and git reset?
A: git revert creates a new commit that does the opposite of an earlier commit and leaves history intact, so it's safe on shared branches. git reset moves the branch pointer back, which rewrites history. Use revert for commits that are already pushed and reset for cleaning up local commits.

Q: How would you undo a bad commit that's already on main?
A: Use git revert hash, then push the new commit. It adds a commit that cancels the change, so nobody's history breaks. Resetting main and force pushing would break everyone who already pulled it.

Q: What does git stash do, and when would you use it?
A: git stash saves your uncommitted changes on a stack and gives you a clean working directory. Use it when you need to switch branches for an urgent fix but aren't ready to commit. git stash pop restores the latest stash and removes it, git stash apply restores without removing, and git stash list shows them. Untracked files need git stash -u.

Q: What is git cherry-pick?
A: git cherry-pick hash copies one commit from another branch onto your current branch as a new commit. It's useful for taking a single bug fix to a release branch without merging everything else. Use it sparingly, because the copy has a different hash and can cause duplicate-change conflicts when the branches merge later.

Q: How can you recover a commit you thought you lost?
A: Use git reflog, which lists where HEAD has recently pointed, including commits dropped by a hard reset, a bad rebase or a deleted branch. Find the commit hash, then git switch -c rescue hash or git reset --hard hash to get it back. Reflog is local and entries expire after weeks, so act fairly soon.

Q: What is a detached HEAD, and how do you get out of it?
A: Detached HEAD means HEAD points straight at a commit instead of a branch, for example after checking out a commit hash or tag. Commits made there belong to no branch. To keep them, run git switch -c new-branch. Otherwise, git switch main.

Q: How would you find which commit introduced a bug?
A: Start with git blame file to see who last changed each line, and git log -p to read the changes. For a bug with no obvious source, use git bisect. You mark a bad commit and a known good one, and Git checks out commits in between, halving the range each time, until you say good or bad and it names the first bad commit.

Q: What do you do if you accidentally commit a secret?
A: Treat the secret as compromised and rotate it right away: revoke the key and issue a new one. Deleting it in a later commit isn't enough, because it stays in history and in any clones. Then remove it from history if needed and add the file to .gitignore. Rotating comes first.
