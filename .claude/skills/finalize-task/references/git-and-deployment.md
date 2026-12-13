# Git, Pull Requests, and Deployment

1. [Branches](#1-branches)
2. [Wrong branch](#2-wrong-branch)
3. [Staging safely](#3-staging-safely)
4. [Commits](#4-commits)
5. [Pushing](#5-pushing)
6. [Pull requests](#6-pull-requests)
7. [Vercel preview](#7-vercel-preview)
8. [Merging and production](#8-merging-and-production)
9. [Recording completion](#9-recording-completion)

## 1. Branches

Lightweight GitHub Flow: `main` is production, and every task has one short-lived branch from the latest `main`. There are no permanent development or release branches.

| Prefix | Use for |
| --- | --- |
| `feat/` | New behavior |
| `fix/` | Defect |
| `refactor/` | Same behavior, better structure |
| `test/` | Tests only |
| `docs/` | Documentation only |
| `chore/` | Setup, tools, or dependencies |

Format: `feat/T004-hourly-rate-calculator`

## 2. Wrong branch

**Uncommitted work on `main` or another branch:** `git switch -c <task-branch>` carries the changes with it. First check whether the current branch contains commits that are not in `main`, because they would come along. If it does, or if Git refuses, stop and explain the options.

**Already committed to the wrong branch:** create the task branch from the current commit, so that the work is safe. Do not move or rewrite the other branch. Tell the user what remains there, and ask.

Unrelated uncommitted changes also remain in the working tree. That is fine; just do not stage them.

## 3. Staging safely

1. Read `git status` and the complete difference, including untracked files.
2. Stage files **by name**. Do not use `git add .` or `git add -A`.
3. If one file contains both this task's and other changes, ask the user how to separate them.
4. Read `git diff --staged` and its file list before committing.

Never include:

- `.env` files, keys, tokens, passwords, or `.vercel/`
- `node_modules/`, build output, coverage, caches, or temporary files

Must be included when they belong to the task: tests, lockfile, task file, index, and synchronized documents.

**AI session transcripts** in `transcripts/` are required for the assessment, so never ignore or delete them. They can contain anything that appeared in a session. Before staging one, search it for credentials, and for personal information such as email addresses and home folder paths. If a credential is found, do not commit the file: tell the user where it is, without repeating it, and recommend replacing that credential. For personal information, tell the user and let them decide, particularly if the repository is public. Do not edit transcripts without approval.

## 4. Commits

[Conventional Commits](https://www.conventionalcommits.org) with the task identifier in the body, or in the subject if it fits:

```text
feat(pricing): implement hourly rate calculator

Task: T004
```

- The type matches the branch prefix. The scope is a short area, such as `pricing`, `report`, `wizard`, `validation`, or `setup`.
- The subject says what changes, in the imperative. Never use "update", "changes", or "final fixes" alone.
- Usually one commit per task. Use several only when each makes sense alone. No empty commits.
- After a failure, add a new commit. Do not amend or rebase commits that were pushed.

The Finalization Record cannot contain its own commit or a pull request that does not exist yet. Put those in the report, and record them at completion. Do not add a commit only to write them down.

## 5. Pushing

1. Confirm with `git remote -v` that the remote is the approved repository.
2. Push only the task branch, and set its upstream.
3. Compare the remote branch with the local commit, for example with `git ls-remote`.

If the push is rejected, read the reason. If someone else added commits, show them and ask. If sign-in is missing, ask the user to sign in themselves, for example with `gh auth login` in their terminal.

## 6. Pull requests

1. Look for an existing one, whatever its state: `gh pr list --head <branch> --state all`.
   - **Open:** push to it, and update its description if it is no longer accurate.
   - **Merged:** go to section 8.
   - **Closed without merging:** ask why before opening another.
2. Create it to `main`, with the title `[T004] Implement hourly rate calculator`. Pass the description from a file, so that its formatting survives.
3. Read it back, and confirm the base, head, commits, and changed files.

Tick a verification line only if it was actually checked. The task file link must work from the pull request page, so use its full GitHub address on the task branch.

**Conflict with `main`:** fetch, and merge `origin/main` into the task branch. Do not rebase. If conflicts are only in the task index or similar records, resolve them by keeping both sides. If they are in application code, tests, or configuration, abort that merge and return the task to `implement-task`. Even a merge without conflicts changes what will be released, so run the full local check again. If `main` changed the same area, request a short re-review.

## 7. Vercel preview

Vercel builds each pushed commit and reports to GitHub. Read what it reports; no Vercel command-line tool is needed.

- `gh pr checks <number>` shows the state and a details link.
- The repository's deployments, through `gh api repos/{owner}/{repo}/deployments`, filtered by commit, and their `statuses`, give the state and the real address.

Confirm that the deployment's commit is the latest one in the pull request. An older successful preview proves nothing about newer code.

**Smoke check** in the browser, in proportion to the change:

- The page loads without errors in the console
- The changed behavior works with a documented example
- One journey next to the change still works
- For visual changes: both themes, and 360 px

If the preview asks for a Vercel sign-in, ask the user to sign in themselves or to check the page. Do not change its protection.

**If it fails,** read the logs that can be reached and compare them with the local build. Common causes are differences in Node version, file names that differ only in upper or lower case, and an outdated lockfile. Fixes to project files are implementation work. Fixes to Vercel settings need the user's approval.

## 8. Merging and production

Merge only with the user's approval for that pull request, and only when it is `READY_TO_MERGE`. Check again just before merging that no new commit or failed check has appeared. Use the repository's normal merge method. Never bypass a required check or enable automatic merging.

After the merge:

1. Confirm the state and merge commit: `gh pr view <number> --json state,mergedAt,mergeCommit`.
2. Fetch `main`, and confirm that it contains the changes.
3. Find the production deployment for **that merge commit**, and confirm that it succeeded.
4. Make the smoke check on the production address. Vercel can keep serving the previous version if a build fails, so a working page alone does not prove that the new version is live.

If later commits were merged meanwhile, verify the current production deployment and confirm that it includes this task.

Delete the merged branch only if the user wants that.

## 9. Recording completion

Completion is known only after production was verified, and `main` accepts no direct commits. So:

1. Create `docs/T004-completion` from the updated `main`.
2. Update the Finalization Record, task status, index, and justified story statuses. Change nothing else.
3. Commit as `docs(tasks): record completion of T004`, push, and open a pull request titled `[T004] Record completion`.
4. Ask for approval to merge. One approval may cover several completion pull requests if the user says so.

This pull request changes only records. It needs no code review or completion record of its own, only confirmation that its deployment succeeded. Records of several tasks that were verified at the same time can share one pull request.
