---
name: groom-task
description: Groom an existing RateCraft task file (T001, T002, ...) from product and technical perspectives, compare it with the latest approved documentation and the actual codebase, refine it, and decide whether it meets the Definition of Ready. Use this skill whenever the user wants to groom, refine, validate, or re-check a planned task, asks "is T003 ready?", "can we start T001?", or "is this task still valid?", or when requirements, decisions, design, standards, or code changed since a task was planned. Works for features, bugs, refactoring, UI/UX, financial, performance, accessibility, security, testing, and technical debt tasks. Not for creating new tasks or replanning (use task-planning), writing application code or tests, code review, or finalization.
---

# Groom Task

Take one planned task and establish, with evidence, whether someone could implement it correctly today without guessing. Refine what is outdated, surface what is undecided, and mark it Ready only when it truly is.

A plan describes the project as it was when it was written. Grooming compares it with how the project is *now*. A task wrongly marked Ready is worse than a blocked one, because the problem then appears in the middle of implementation.

## Boundaries

- **Grooming only.** Do not write or change application code or tests, review code, or finalize. Running existing checks is allowed if they change nothing.
- **One task at a time,** updated in its own file. Never create a duplicate or a separate grooming task.
- **Refine, do not redefine.** Correcting the plan to match approved documentation and real code needs no approval. Changing scope, business behavior, financial rules, architecture, technical decisions, design rules, or dependencies does.
- **Never invent or assume.** A recommendation is not an approved decision.
- **Never claim what was not seen.** Unread code, unrun checks, and unmeasured performance are reported as such.
- **Hand over replanning.** New tasks, splitting, and material documentation changes belong to the `task-planning` skill, after the user agrees.
- **Stay proportional.** A small task gets a short report. Review what the task touches, not the whole project.

## Resources

| File | Read it |
| --- | --- |
| [references/review-guide.md](references/review-guide.md) | At steps 4 to 8: what to check in product, technical, React, financial, design, impact, and testing reviews |
| [references/definition-of-ready.md](references/definition-of-ready.md) | At steps 13 and 14: readiness checklist, outcomes, and status changes |
| [assets/grooming-report-template.md](assets/grooming-report-template.md) | At step 11 for the report, and step 13 for the record kept in the task |
| [task template](../task-planning/assets/task-template.md) | When updating the task: its sections and order are mandatory |

## Sources and authority

Discover documents from `docs/README.md` and the folder indexes. Read only those the task touches.

| Question | Authority |
| --- | --- |
| What should the product do? | Approved PRDs, User Stories, and acceptance criteria |
| How should it be built? | Approved TDRs, system design, and Engineering Standards |
| How should it look and behave? | Design System |
| What does it do today? | Code and tests. They are evidence of the present, not proof of what was intended |

If two approved sources disagree, quote both and ask. If code and documentation disagree, report it as a finding; do not change either to fit the other.

## Workflow

### 1. Read the task

Find the task in `docs/engineering/tasks/` by its identifier. Read all of it, its row in the index, and what it links to. Understand the problem, outcome, boundaries, steps, criteria, tests, dependencies, questions, and status. Do not edit it yet.

Check the status before continuing:

| Status | Action |
| --- | --- |
| Planned, Blocked | Continue |
| Ready | Continue as a re-check |
| In Progress | Report findings. Change the task only if the user agrees |
| Completed | Do not change it. Suggest a follow-up through `task-planning` |
| Superseded | Stop, and point to its replacement |

### 2. Review current documentation

Read the relevant current roles, jobs, stories, PRDs, TDRs, system design, Design System, and Engineering Standards. Look for changed requirements, rules, criteria, responsibilities, and replaced decisions.

**Detect changes by content:** compare recorded source revisions with the current ones and read the Git differences when history exists. Otherwise, compare each identifier, criterion, and link in the task directly with the current documents. Modification times alone prove nothing.

### 3. Inspect the current code

First establish what exists. Then follow the actual path through it: user action, state, validation, calculation, and display. Look for relevant pages, components, hooks, context, helpers, schemas, types, constants, storage, error handling, tokens, and tests, and for anything reusable.

- **No application yet:** confirm this from the repository, and mark code checks as Not Applicable. This does not block an initialization task.
- **Code exists but cannot be read:** say so. Technical grooming is then incomplete, and the task cannot be Ready.

### 4. Detect stale planning

Compare the plan with steps 2 and 3, with related completed tasks, and with its dependencies. Classify every finding and give its evidence, such as a document section, `file:line`, or test result:

- **Confirmed Finding:** shown by evidence
- **Potential Risk:** plausible, not shown
- **Unresolved Question:** needs an answer

### 5. Groom the product side

Does the problem still exist, and is it still worth solving? Is the expected behavior unambiguous, complete, and traceable? Use the review guide.

### 6. Groom the technical side

Would these steps work in the current code, and do they follow approved decisions? Review React, rendering, financial logic, design, and standards where they apply. Compare alternatives only where no approved decision exists.

### 7. Analyze impact

List significant effects on workflows, components, state, storage, report, simulator, PDF, themes, tests, tasks, and documentation. For each: what is affected, why, confirmed or potential, and how the risk is reduced or checked.

### 8. Validate testing

Every acceptance criterion needs a suitable verification method, in proportion to risk. Where useful, run existing relevant checks in `frontend/` to learn the starting point. Use commands that change nothing: no automatic fixes, snapshot updates, or installations. Report what was run and its real result.

### 9. Collect open questions

Classify each by type: product, financial, technical, architecture, Design System, Engineering Standards, dependency, testing, security and privacy, or performance. Give the question, why it matters, evidence, options with trade-offs, a recommendation if justified, and whether it is blocking.

Try to answer from the project first. Ask the user only what it cannot answer.

### 10. Validate scope and dependencies

Confirm one problem, clear boundaries, and measurable completion. Check that each predecessor is really done: its status *and* the result this task needs. A predecessor that is only planned is an unresolved dependency.

If the task holds independent problems or is too large, name them, recommend a split and order, and offer `task-planning`.

### 11. Present findings

Give the report using its template **before** making material changes.

- **Decisions needed:** ask, and wait. Do not finalize while a blocking question is open.
- **No decisions needed:** continue with the refinements. Do not ask for approval that is not required.

### 12. Synchronize documentation when required

If approved documentation already supports the task, leave it alone. If grooming shows that it must change, explain what and why, get approval, and hand the change to `task-planning`. Then confirm it was made before continuing. Never adjust a requirement to fit an implementation.

### 13. Update the task

Keep the identifier, filename, and mandatory section order.

- Correct every section that is out of date, so that What, How, criteria, and tests still agree with each other.
- Update Documentation Impact, the source revision, References, Dependencies, and Open Questions.
- Add or extend the **Grooming Record** at the end, using the form in the report template. Keep earlier entries.
- Check readiness, set the status (step 14), and then update the index if status, description, or dependencies changed.

If a blocking question remains, record only confirmed corrections, the question, and the status.

### 14. Decide readiness and status

Go through the Definition of Ready. Mark each check Passed, Failed, or Not Applicable, with evidence. Missing evidence is a failure, not a pass. Then choose one outcome and apply its status using the same reference:

`READY` · `NEEDS_CLARIFICATION` · `NEEDS_REPLANNING` · `BLOCKED` · `ALREADY_IMPLEMENTED` · `OBSOLETE`

These are grooming outcomes, not task statuses. The task file uses only the existing statuses.

### 15. Verify and finish

Reopen the files and confirm:

- [ ] Template sections are complete and in order; the identifier is unchanged
- [ ] Links, file references, and identifiers resolve
- [ ] Status, description, and dependencies match the index
- [ ] The outcome follows from the checklist
- [ ] Nothing outside the task and index changed, except documentation synchronized with approval
- [ ] No application code or tests changed

End with the final outcome, the task status, what changed, and what is needed next. Claim only changes that were made and checks that were run.

## When something is wrong

| Situation | Response |
| --- | --- |
| Task not found | Say so, list existing tasks, and ask for the identifier |
| A needed document is missing | Name it and its effect. Block readiness if it is necessary |
| Requirements conflict | Show both. `NEEDS_CLARIFICATION` |
| The plan no longer fits | `NEEDS_REPLANNING`, and hand over to `task-planning` |
| Partly implemented | Separate verified existing work from what remains, and narrow the steps. Keep all original acceptance criteria |
| Seems fully implemented | `ALREADY_IMPLEMENTED` with evidence. Never mark it Completed here |
