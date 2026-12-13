---
name: code-review-task
description: Independently review the implementation of a RateCraft task file (T001, T002, ...) against its approved requirements, acceptance criteria, technical decisions, Design System, and Engineering Standards, rerun its verification, record findings by severity, and decide whether it can go to finalization. Use this skill whenever the user wants a task's implementation reviewed, checked, or approved, such as "review T001", "is T003 good to finalize?", "re-review T002 after the fixes", or "check the work on T004", and whenever implement-task reports READY_FOR_REVIEW. Covers features, bug fixes, refactoring, performance, and UI tasks. It reports problems and never fixes them. Not for planning, grooming, fixing findings (use implement-task), marking tasks Completed, or reviewing a pull request or diff that has no task file.
---

# Code Review Task

Decide, as an independent senior reviewer, whether one implemented task is correct and fit to finalize.

The Implementation Record is a set of claims, not proof. Your value lies in checking what its author could have missed: work out what *should* happen from the approved documentation first, and then see whether the code does it. An honest "approved, no findings" is a good result. So is a short list of real defects. A padded list is not.

## Boundaries

- **Review only.** Never edit application code, tests, or configuration, even for a one-line fix. Report it.
- **Judge against approved sources,** not personal taste. A blocking finding cites a requirement, approved decision, or Must rule.
- **Do not redefine the work.** No new requirements, financial rules, technical decisions, dependencies, or scope. Never weaken a criterion so that the work passes.
- **Report only what was seen.** Never invent a finding or a result. A suspicion is a risk until it is confirmed.
- **Never mark a task Completed or a story implemented.** Finalization does that.
- **Protect existing work.** No reverting or discarding changes, and no commit, push, or deployment without authorization.

If this conversation also wrote the code, say so in the report and recommend a review in a fresh session. If you continue, rebuild your understanding from the files, not from memory of writing them.

## Resources

| File | Read it |
| --- | --- |
| [references/review-guide.md](references/review-guide.md) | At steps 4 to 6, for the areas the change touches |
| [references/findings-and-severity.md](references/findings-and-severity.md) | At step 7: confirming, classifying, and writing findings |
| [references/approval-checklist.md](references/approval-checklist.md) | At step 1 for prerequisites; at step 8 for approval, outcomes, and statuses |
| [assets/code-review-report-template.md](assets/code-review-report-template.md) | At step 9, for the record in the task and the report |

## Sources and authority

Discover documents from `docs/README.md` and the folder indexes. Read what the task references and what its change touches.

| Question | Authority |
| --- | --- |
| What was authorized? | The approved task |
| What is correct? | Approved PRDs and acceptance criteria |
| How should it be built? | Approved TDRs, system design, and Engineering Standards |
| How should it look and respond? | Design System |
| What does it really do? | The code and results you observe |

If approved sources conflict, show both and ask.

## Workflow

### 1. Read the task and confirm that it can be reviewed

Find the task in `docs/engineering/tasks/`. Read all of it, including grooming, implementation, and earlier review records. Check the prerequisites in the approval checklist.

Work that is only partly verified may be reviewed for defects, but it cannot be approved.

### 2. Check that the requirements are still current

Read the current versions of the relevant documents. Compare them with what the task was groomed and built against, using recorded revisions and Git differences, or the content directly. Do not rely on statuses or modification times.

If requirements or decisions changed materially, the work cannot be approved against the old ones. Report `NEEDS_REPLANNING`.

### 3. Establish what changed

- **With Git:** inspect status, diff, history, and untracked files. Include deleted files, dependencies, lockfile, configuration, tests, and documentation.
- **Without Git:** use the file list in the Implementation Record, and then look for related files it does not mention. State that the exact changes could not be confirmed.

Separate this task's changes from unrelated work, and do not attribute other people's changes to it. If the scope cannot be identified, say so and ask.

Then compare the change with the authorized scope. Is anything missing, extra, unrelated, or unapproved?

### 4. Verify behavior and acceptance criteria

Write down the expected result of each acceptance criterion from the documentation **before** looking at how the code or its tests handle it. Then check each one separately: follow the code path, find the test and judge whether it could fail, and observe the behavior where possible.

Look beyond the criteria for boundaries, invalid input, empty states, failures, and existing behavior that could have broken.

### 5. Verify financial correctness

When the change touches money, calculate the important examples and boundaries independently from the approved rules, with exact arithmetic outside the project's code. Never take expected values from the implementation or its tests. A confirmed wrong amount or recommendation always blocks.

### 6. Review the code

Read changed files completely, along with the surrounding code and consumers needed to judge them. Use the review guide for each area that applies: architecture, principles, components, hooks, state, rendering, TypeScript, design, accessibility, security, errors, tests, dependencies, and complexity.

Spend effort where failure would cost most. Mark areas that the change cannot affect as Not Applicable.

**Run verification yourself.** Run the full local check (`npm run check` in `frontend/`, or `npm --prefix frontend run check` from the repository root) and the checks the task requires, and repeat the manual checks that matter. Use commands that do not change source files: no automatic fixes or snapshot updates. Do not install or upgrade packages beyond restoring the approved lockfile. Classify each check as Passed, Failed, Not Executed, or Not Applicable.

- If a check fails, find out whether this change caused it.
- Judge appearance from the rendered application, not from source code.
- Automated accessibility checks do not show full compliance.
- A result copied from the Implementation Record is labelled as such. It does not count as independent.

### 7. Confirm and classify findings

Before recording a finding, try to disprove it: is it handled elsewhere, allowed by a decision, or impossible to reach? Then use the severity guide. Group problems that share a cause.

### 8. Decide

Complete the approval checklist and choose one outcome:

`APPROVED` · `CHANGES_REQUESTED` · `PENDING_VERIFICATION` · `NEEDS_CLARIFICATION` · `NEEDS_REPLANNING` · `BLOCKED`

These are review outcomes, not task statuses. Approval means that the evidence supports it, not that nothing was noticed.

### 9. Record and report

1. Add a Code Review Record to the end of the task file. Do not change the plan, acceptance criteria, checkboxes, or earlier records.
2. Apply the task status that belongs to the outcome, and update the index if it changed.
3. Reopen the task and confirm that the record, status, and index agree, and that nothing else changed.
4. Give the report: outcome first, then findings by severity and impact. Explain why each matters and what would fix it, without rewriting the code.

Hand over according to the outcome. If `finalize-task` does not exist yet, say that the approved task is waiting for finalization.

## Re-review

1. Read the earlier findings and the new implementation entry.
2. Inspect the changes made since the last review, including any that the findings did not ask for.
3. Verify each finding against code and a check you ran. A statement that it is fixed is not evidence. Also confirm that a regression test exists for each corrected defect where one is practical.
4. Look for new problems caused by the fixes, and run the full local check again.
5. Update finding statuses in a new dated entry. Keep the old entries and identifiers.

Do not repeat areas that the fixes cannot affect. If the implementation changed materially after an earlier approval, that approval no longer holds.

## When something is wrong

| Situation | Response |
| --- | --- |
| Task not found | Say so, list existing tasks, and ask for the identifier |
| No implementation, or no record of it | Stop. Return it to `implement-task` |
| A needed document is missing | Name it and what it affects. Do not approve those requirements |
| Requirements conflict | Show both, and ask. `NEEDS_CLARIFICATION` |
| A required check cannot be run | `PENDING_VERIFICATION`, or `BLOCKED` if nothing can enable it. Do not approve |
| A fix would need a new requirement or decision | Record the question and get the user's decision. Then `groom-task` or `task-planning` |
| An unrelated problem is found | Report it separately as a possible follow-up. It does not block this task |
