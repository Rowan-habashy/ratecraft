---
name: finalize-task
description: Finalize a RateCraft task (T001, T002, ...) that passed code review. Verifies the final quality gates and Definition of Done, synchronizes documentation, commits the approved changes on the task branch, pushes it, opens or updates the GitHub pull request, checks the Vercel preview, and after the merge verifies production and marks the task Completed. Use this skill whenever the user wants to finalize, ship, or close a reviewed task, such as "finalize T001", "open the PR for T003", "is the T002 preview OK?", "T002 was merged, finish it", or "can T004 be marked completed?", and whenever code-review-task reports APPROVED. Not for implementing or fixing code (use implement-task), reviewing it (use code-review-task), planning, or committing work that has no approved task.
---

# Finalize Task

Take one reviewed task from "approved" to "working in production", and make the records tell the truth about it.

Finalization is the last point at which a gap can be noticed cheaply, and the first at which work leaves this computer. So it verifies before it publishes, publishes only what was reviewed, and calls nothing complete until it has been seen in production.

## Boundaries

- **No application code, tests, or fixes.** A defect goes back to `implement-task`, and then through review again.
- **Only reviewed work is published.** If the code changed after approval, return it to `code-review-task`.
- **Only this task's files are committed.** Never discard, reset, stash, or overwrite anyone else's changes.
- **No force-push, history rewriting, or direct commits to `main`.** The one-time bootstrap is the only exception.
- **Never merge without the user's explicit approval of that pull request.**
- **Never publish secrets.** Check before staging, because a pushed secret must be treated as exposed.
- **State only what was verified.** A local build is not a deployment. Never guess an address, identifier, or result.

### What the user's request authorizes

| Request | Authorizes |
| --- | --- |
| "Finalize T002", "open the PR for T002" | Committing this task's files, pushing its branch, and opening or updating its pull request |
| A question, such as "is T002 ready?" | Checks only. Report, and ask before publishing |
| "Merge it" | Merging that pull request, once it is `READY_TO_MERGE` |
| None of these | Creating a repository or Vercel project, changing visibility or settings, and deploying by hand. Ask each time |

## Resources

| File | Read it |
| --- | --- |
| [references/definition-of-done.md](references/definition-of-done.md) | At steps 1, 3, and 10: prerequisites, checklist, outcomes, and statuses |
| [references/git-and-deployment.md](references/git-and-deployment.md) | Before steps 5 to 10: branches, staging, commits, pull requests, Vercel, and completion |
| [references/bootstrap.md](references/bootstrap.md) | Only when the repository or Vercel project does not exist yet |
| [assets/pull-request-template.md](assets/pull-request-template.md) | At step 7: the mandatory description |
| [assets/finalization-record-template.md](assets/finalization-record-template.md) | At steps 5 and 10 for the task record, and at the end for the report |

## Where to start

Discover the actual state first, because work may have stopped partway.

| State | Start at |
| --- | --- |
| Approved, and no pull request | Step 1 |
| Pull request open | Steps 1 and 2, and then 7 for updates or 8 for the preview |
| Pull request merged | Step 10 |
| No repository, remote, or Vercel project | Do steps 1 to 4 locally, and then stop and report that the bootstrap is needed |

## Before the pull request

### 1. Read the task and confirm that it can be finalized

Find the task in `docs/engineering/tasks/`. Read all of it, including the Grooming, Implementation, and Code Review Records. Check every prerequisite in the Definition of Done reference. If one is missing, stop the affected work and report it.

### 2. Confirm that the approval still holds

- The latest review outcome is `APPROVED`, no blocking finding is open, and every deferral has the user's approval.
- The code is the code that was reviewed. Compare it with the recorded revision and reviewed file list. If the review covered uncommitted work, the revision alone cannot show later changes, so compare the actual difference with what the record describes.
- Relevant documentation has not changed in a way that affects the task.

If you cannot show that the code is unchanged, return it for a short re-review. Task records and documentation may change after approval; application code, tests, configuration, and dependencies may not.

### 3. Verify the criteria and quality gates

Run the full local check (`npm run check` in `frontend/`, or `npm --prefix frontend run check` from the repository root) on the exact files that will be committed, plus any check the task requires. Then go through the acceptance criteria one at a time: expected behavior, method, actual result, evidence, and Passed, Failed, Not Executed, or Not Applicable.

Manual evidence from the approved review can be reused if what it covers has not changed. Say that it was reused. Repeat it if anything relevant changed.

For engineering standards, rely on the Code Review Record. Do not perform a second full review. If you notice a real defect anyway, stop and report it.

A failed or unverified mandatory criterion stops finalization: `CHANGES_REQUIRED`.

### 4. Synchronize documentation

Find documents that no longer match the approved result: indexes, links, system design, project README, and related tasks. Update only those, and only to describe what was approved.

- If the implementation differs from a requirement, the implementation is wrong. Do not edit the requirement.
- A material change to requirements or decisions goes to `task-planning`.
- Leave story status alone for now. It changes after the merge.

### 5. Prepare the branch and the record

1. Inspect the branch, working tree, remote, and existing pull requests. Decide which changes belong to this task.
2. Confirm that the work is on the task's branch. If not, move it safely, as the Git reference describes.
3. Add a Finalization Record to the task with the outcome `READY_FOR_PR`. Keep the task In Progress.

### 6. Commit and push

Read the final difference, stage this task's files by name, check what is staged, and commit with a Conventional Commit message that includes the task identifier. Push the branch, and confirm that the remote has the expected commit.

### 7. Create or update the pull request

Look for an open pull request for this branch, and update it if there is one. Otherwise create one to `main`, titled `[Txxx] Short description`, with the description template. Then confirm that its branches, commits, and files are exactly what you intended.

### 8. Verify the preview

Find the Vercel deployment for the pull request's **latest commit**, confirm its state, and make a short smoke check in a browser when possible: it loads, the changed behavior works, and nothing obvious is broken. Follow the deployment reference.

| Result | Response |
| --- | --- |
| Succeeded, and checked | `READY_TO_MERGE`, if all other required checks pass |
| Still building, or cannot be opened | `PREVIEW_PENDING`. Say what is missing |
| Failed because of the code | `CHANGES_REQUIRED`. Give the cause from the logs, and return it to `implement-task` |
| Failed because of settings or access | `BLOCKED`. Say what the user must change |

Never deploy another version by hand to get around a failure.

### 9. Report and wait

Give the report. If the pull request is ready, ask whether to merge it. Then stop.

## After the merge

### 10. Verify production and complete

1. Confirm from GitHub that the pull request is merged, and that `main` contains its changes.
2. Confirm that the production deployment for that commit succeeded, and make the relevant smoke checks on the production address.
3. Complete the Definition of Done. If a check is missing, use `PENDING_PRODUCTION_VERIFICATION`, and leave the task In Progress.
4. If everything is satisfied, record completion on a small documentation branch, as the Git reference describes:
   - Finalization Record with the outcome `FINALIZED`
   - Task status Completed, in the file and the index
   - Acceptance checkbox for the Definition of Done
   - User story status, only where justified
5. Open its pull request, and ask for approval to merge it. Completion is official once it is merged.

**User stories.** A story changes to "Implemented" only when *every* one of its acceptance criteria is implemented, verified, and in production, usually through several tasks. One finished task is not enough. Check each criterion against completed tasks, and leave the story as "Not implemented" if any is missing. Also correct the summary sentence at the top of `docs/user-stories.md` when it is no longer true.

If production is broken, report it at once with the evidence and options, such as reverting through a new pull request. Do not act without approval.

## Verify and report

Before finishing, reopen what you changed. Confirm that the task, index, and links agree, that earlier records are intact, and that unrelated changes are still in the working tree. Then report with the template: outcome first, then anything that failed or was not checked, and the next action.

## When something is wrong

| Situation | Response |
| --- | --- |
| Task not found | Say so, list existing tasks, and ask for the identifier |
| Not approved, or changed since approval | Stop. `CHANGES_REQUIRED`, and return it to `code-review-task` |
| Sign-in or permission is missing | `BLOCKED`. Tell the user what to do. Never ask for a password or token in the conversation |
| Push is rejected | Find out why. Never force it |
| Conflict with `main` | Follow the Git reference. Resolving code conflicts is implementation work |
| Unrelated changes are present | Leave them, and mention them |
