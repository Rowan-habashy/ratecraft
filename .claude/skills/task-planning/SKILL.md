---
name: task-planning
description: Plan RateCraft engineering work as traceable task files in docs/engineering/tasks/, and keep the project documentation and existing tasks in sync with approved changes. Use this skill whenever the user wants to plan, scope, or break down a feature, user story, bug fix, technical, UI/UX, or performance improvement, plan the initial implementation, create or revise tasks, or update tasks after documentation changed, even if they only say "what should we build next", "split this up", or "we decided to change X". Not for writing application code, grooming tasks to Ready, reviewing code, or finalizing work.
---

# Task Planning

Turn a request into well-defined engineering tasks that agree with the approved documentation. The output is task files, an updated task index, and, when a request changes what was approved, updated documentation.

Planning exists so that implementation involves no guessing. A gap found here costs a question; a gap found during implementation costs rework. That is why questions come before tasks, and documentation before the tasks that depend on it.

## Boundaries

- **Planning only.** Do not write application code, groom, implement, review code, or finalize.
- **Set only `Planned` or `Blocked`.** Other statuses belong to later workflows.
- **Never invent** requirements, formulas, design values, or technical decisions. Ask instead.
- **Approval first.** Get the user's explicit approval before changing a requirement, decision, design rule, engineering standard, or dependency. A request to plan something is not approval of the decisions it raises.
- **Never settle a documentation conflict silently.** Quote both sources and ask.
- **Stay in the approved architecture:** frontend-only, conventional React. No backend, database, API, infrastructure, or extra layers.
- **Stay proportional.** RateCraft is a small calculator. Prefer fewer, cohesive tasks and the simplest solution.

## Resources

| File | Read it |
| --- | --- |
| [references/impact-analysis.md](references/impact-analysis.md) | At steps 3, 4, 8, and 9: what to check in each document type, classifications, update order, and how to change existing tasks |
| [references/solution-planning.md](references/solution-planning.md) | At steps 6 and 7: task boundaries, and React, financial, design, and testing questions |
| [assets/task-template.md](assets/task-template.md) | At step 10: the mandatory task format |

## Finding documentation

Start at `docs/README.md` and follow the folder indexes: `docs/PRDs/README.md`, `docs/TDRs/README.md`, and `docs/engineering/README.md`. Each index says what every file covers. Open only the files the request touches.

A quick way in is to search `docs/` for an identifier (US, AC, FR, NFR, BR, INV, BD, UX, OQ, DD, TDR), or to use the traceability table linked from `docs/README.md`.

Current approved documentation is authoritative, ahead of code, old tasks, and memory. Use the folder names that actually exist; never create a parallel folder.

## Workflow

### 1. Understand the request

State what needs solving, why, the expected outcome, the scope, and who it serves. Classify it: new feature, user story, bug fix, technical improvement, UI/UX improvement, performance improvement, documentation change, or task revision.

If the starting point is *changed documentation* rather than a new request, first identify what changed (see "Detecting changes" in the impact reference), and then continue with step 3.

### 2. Review the relevant documentation

Read the relevant roles, jobs, stories, PRD files, TDRs, system design, Design System, and Engineering Standards. Review existing source code when it exists and matters, especially for bugs: record what actually happens and what the documentation says should happen.

Decide whether approved documentation already supports the request. Note anything missing, outdated, ambiguous, or conflicting.

### 3. Analyze documentation impact

Check each category separately using the impact reference: product, TDRs, system design, Design System, Engineering Standards. Classify every relevant document and record the reason:

- No Change Required
- Update Required
- New Document Required
- Supersede Required
- Blocked — Requires Clarification or Approval

If everything is supported, say so and make no documentation changes.

### 4. Analyze existing tasks

Read `docs/engineering/tasks/README.md` and related task files, if they exist. Find related, duplicate, affected, and completed tasks. Decide between creating, updating, splitting, adding a follow-up, or changing nothing.

### 5. Resolve open questions

List what is missing, ambiguous, or conflicting. Separate them:

- **Blocking:** the answer would change what is built or how it is verified.
- **Non-blocking:** work can proceed correctly without it.

For each decision, explain why it matters, the realistic options with trade-offs, and your recommendation. Then ask, and wait for the answer. If it does not come, the dependent task is `Blocked`; unaffected tasks can continue.

### 6. Define task boundaries

Each task solves one problem, has a measurable outcome, and can be completed and verified on its own where possible. Split or combine using the guidance in the solution reference. Set dependencies and order.

### 7. Plan the solution

Describe actionable steps based on approved decisions, using the solution reference. Name the responsibilities and files involved and link to the rules they follow. Do not include implementation code, and do not copy formulas, tokens, or standards into the task: copies become outdated.

### 8. Synchronize documentation

Apply approved changes **before** finalizing the tasks that depend on them, in the order given in the impact reference. Change only affected documents, and preserve identifiers and decision history.

Two kinds of wording must stay honest: a proposal is not an approved decision, and planned work is not implemented. If an update is blocked, record the blocker and do not finalize its tasks.

### 9. Synchronize existing tasks

Update tasks affected by the approved changes, following the status rules in the impact reference. Leave unaffected tasks alone.

### 10. Write the tasks

Store each task as `docs/engineering/tasks/Txxx-descriptive-name.md`, in kebab-case.

- **Next identifier:** one above the highest found in *both* the filenames and the index, including superseded tasks. Start at T001. Never reuse an identifier.
- **Format:** copy the template and fill in every section in its order. If a section has nothing to report, say so explicitly.
- **Status:** `Planned` when complete with no blocking question; otherwise `Blocked`.

### 11. Update the task index

Keep `docs/engineering/tasks/README.md` in step with the files:

```markdown
| ID | Task | Description | Status | Dependencies |
| --- | --- | --- | --- | --- |
| T001 | [Task title](T001-task-name.md) | One sentence | Planned | None |
```

When creating the first task, also create this index with a short introduction, and add the folder to `docs/engineering/README.md`. Keep rows for completed and superseded tasks.

### 12. Verify

Check the result, not your intention. Reopen the files and confirm:

- [ ] Every relevant document has a classification and reason
- [ ] Approved documentation changes are applied, and nothing unrelated changed
- [ ] Existing tasks were reviewed; there are no duplicates
- [ ] Every task follows the template, with What, Why, How first and in that order
- [ ] Every task is consistent with the architecture, Engineering Standards, and, for UI work, the Design System
- [ ] Financial rules and invariants are unchanged unless a change was approved
- [ ] Acceptance criteria are measurable, trace to the documentation, and each has a verification method
- [ ] Dependencies exist, are complete, and form no cycle
- [ ] No `Planned` task has a blocking question
- [ ] All links and identifiers resolve
- [ ] The index matches the task files: identifier, title, status, dependencies
- [ ] No application code was written

Fix what fails, and report what cannot be fixed.

## Execution summary

Finish with a short report. Include only what applies, and claim only changes you made and checked:

1. Requested change and classification
2. Documentation reviewed, and its impact
3. Documents created or updated
4. Tasks created and updated
5. Dependencies and recommended order
6. Completed tasks that need follow-up
7. Open questions and blocking decisions
8. Verification results, including anything that failed or was not checked

Planned tasks still need the separate grooming workflow before implementation.
