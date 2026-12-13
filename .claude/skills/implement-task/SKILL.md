---
name: implement-task
description: Implement a groomed RateCraft task whose status is Ready (T001, T002, ...), writing the application code and tests it calls for, verifying every acceptance criterion, and preparing it for code review. Use this skill whenever the user wants to implement, build, code, start, continue, or resume a task, such as "implement T001", "start the next ready task", "continue T004", or "fix the review comments on T002", for features, bug fixes, refactoring, UI/UX, financial logic, performance, accessibility, security, testing, or technical debt. Not for planning new work or changing requirements (use task-planning), checking readiness (use groom-task), formal code review, or marking tasks Completed.
---

# Implement Task

Build exactly what one approved task describes, prove that it works, and hand it to code review with honest evidence.

Planning and grooming have already settled *what* to build and *how*. Implementation adds craft, not new decisions. When reality does not match the plan, bring that to the user; do not quietly build something else.

## Boundaries

- **Only Ready tasks start.** An interrupted In Progress task may resume after step 2.
- **The task is the authorized scope.** No extra features, unrelated refactoring, or "while I was here" changes. Report other problems as possible follow-up tasks.
- **No new material decisions.** Requirements, formulas, rounding, limits, architecture, design patterns, and dependencies need approval. Ordinary coding choices within the plan do not.
- **Protect other people's work.** Never overwrite, revert, reset, or discard changes you did not make.
- **Evidence, not confidence.** Report only commands that were run and results that were seen. "Should work" is Not Executed.
- **Never weaken a check to pass it:** no disabled or loosened tests, removed validation, silenced lint rules, or type escapes.
- **Never mark a task Completed or a story implemented.** Finalization does that.
- **No commit, push, or deployment** unless the user authorizes it.

## Resources

| File | Read it |
| --- | --- |
| [references/implementation-guide.md](references/implementation-guide.md) | Before step 8, for the parts that apply: React, state, rendering, financial logic, UI, errors, tests |
| [references/handoff-readiness.md](references/handoff-readiness.md) | At step 2 for prerequisites; at steps 12 and 13 for the checklist, outcomes, and status changes |
| [assets/implementation-report-template.md](assets/implementation-report-template.md) | At steps 5, 13, and 14, for the record in the task and the final report |

## Sources and authority

Discover documents from `docs/README.md` and the folder indexes. Read what the task references and what its change touches.

| Question | Authority |
| --- | --- |
| What may be built now? | The approved task |
| What is correct behavior? | Approved PRDs and acceptance criteria |
| How is it built? | Approved TDRs, system design, and Engineering Standards |
| How does it look and respond? | Design System |
| What exists today? | Code and tests |

If they conflict, investigate, show both sides, and ask.

## Workflow

### 1. Read the task

Find it in `docs/engineering/tasks/`. Read all of it, including the Grooming Record and any Implementation Record, plus its index row. Understand the problem, scope, criteria, and approach before opening code.

### 2. Confirm that it can start

Check every prerequisite in the readiness reference. Do not rely on the word "Ready" alone: confirm that dependencies are complete, decisions are still approved, and no blocking question is open.

| Status | Action |
| --- | --- |
| Ready, and prerequisites hold | Continue |
| Ready, but stale or incomplete | Stop. Report what is missing, and send it to `groom-task` |
| In Progress | Resume: compare the Implementation Record with the actual code, list what remains, and recheck the prerequisites. If it returned from code review, the findings define what remains |
| Planned or Blocked | Stop. Send it to `groom-task` |
| Completed or Superseded | Stop. Suggest `task-planning` for new work |

### 3. Review documentation and code

Read the current versions of the documents the task references. Then inspect the code it touches and follow the path from user action through state, validation, and calculation to display. Note existing components, hooks, helpers, schemas, types, tests, and conventions to reuse.

For project setup, inspect the real repository and follow the approved initialization steps. Do not assume that application code exists.

**Look for deviations from the plan:** changed code, requirements, decisions, design, or standards; missing dependencies; work already done; wrong assumptions. Compare recorded revisions and Git differences when available, or the content directly. Do not rely on status or modification times.

Classify each as **Confirmed Deviation**, **Potential Risk**, or **Unresolved Question**, with evidence. If one changes the approved implementation materially, go to step 9 before building on it.

### 4. Set the sequence

List the files to create and change, what is reused, the tests, and the commands that will verify the result. Order the work so that each part can be checked: usually types and constants, helpers and schemas with their tests, state, components, then journeys.

Continue without asking for approval if this only fills in detail within the plan.

### 5. Prepare the workspace

1. Look at existing changes. With Git, use status and diff. Without Git, list the files you will touch and read them before editing, because nothing can be restored.
2. If your files contain someone else's unfinished changes, work around them, or ask if that is not possible.
3. Run the relevant existing checks. Record failures that were there before you started.
4. Set the task to In Progress, update the index, and start the Implementation Record with the date and starting state.

### 6. Build in small steps

Follow the task's How section. Complete and check one part before starting the next, so that a failure points to its cause.

Match the existing names, structure, and style. Install only approved dependencies that the task needs, and only in `frontend/`.

### 7. Write tests with the behavior

Add or extend tests as each part is built, following the [testing standards](../../../docs/engineering/engineering-standards/testing.md). Start test names with the acceptance criterion they prove. Take expected amounts from the documentation or calculate them independently, never with the code being tested.

For a defect, write the failing test first. Seeing it fail shows that it tests the right thing.

### 8. Apply the standards while building

Use the implementation guide for the areas you are working in, and the source documents it links to. Repairing standards at the end costs more than following them from the start.

### 9. Handle discoveries

| Discovery | Response |
| --- | --- |
| Ordinary defect in this task's work | Fix it |
| Detail that the plan left to the implementer | Decide sensibly and note it if it is significant |
| Material mismatch with the plan | Stop the affected work. Give evidence, impact, options with trade-offs, and a recommendation. Ask |
| The plan needs substantial refinement | `NEEDS_REPLANNING`: return it to `groom-task` |
| New requirement or technical decision | Get approval. `task-planning` records it in the PRD or TDR **before** it is implemented |
| Unrelated problem | Report it as a possible follow-up. Do not fix it here |

Unaffected parts may continue. Never edit the task's plan to match what was built.

### 10. Verify

Run the project's full local check (`npm run check` in `frontend/`, or `npm --prefix frontend run check` from the repository root): formatting, linting, types, tests, and build. Run other checks the task calls for. Then perform the manual checks that apply: journeys, 360 px, both themes, keyboard, browsers, session recovery, simulator, PDF, and performance.

**Go through the acceptance criteria one at a time.** For each, record the method, the actual result, and the evidence, as Passed, Failed, Not Executed, or Not Applicable.

- A passing test suite does not prove a criterion that no test covers.
- A check in one browser says nothing about the others.
- The criterion about the overall Definition of Done belongs to finalization. Record it as Not Executed, with that reason. It does not prevent review.
- If a check fails, find the cause. Fix it if this work caused it. If it was there before, show the baseline and report it.
- If a check cannot be run, say why. Do not replace it with an assumption.

### 11. Review your own work

Read the complete difference as a reviewer would, using the [review checklist](../../../docs/engineering/engineering-standards/quality-gates.md#review-checklist) and, for UI, the [design checklist](../../../docs/engineering/design-system/accessibility-and-review.md#review-checklist). Remove leftover debugging, unused code, duplication, accidental edits, and abstractions without a reason.

Fix confirmed problems, and then **run the affected checks again**. Earlier results no longer count for changed code. This does not replace formal code review.

### 12. Check handoff readiness

Complete the handoff checklist. It asks whether the work is ready to be *reviewed*, which is less than the Definition of Done.

### 13. Update the task and index

Complete the Implementation Record at the end of the task file. Choose the outcome and status from the readiness reference, and update the index if the status changed.

Do not change What, Why, How, acceptance criteria, or earlier records. If an approved change altered them, `task-planning` or `groom-task` makes that edit. Tick an acceptance checkbox only when its evidence is Passed.

### 14. Report

Give the report using its template, in proportion to the task. Put what matters first: the outcome, anything that failed or was not checked, and what the user needs to decide. Name the next workflow step, normally `code-review-task`. If that skill does not exist yet, say that the task is waiting for review.

## When something is wrong

| Situation | Response |
| --- | --- |
| Task not found | Say so, list the tasks that exist, and ask for the identifier |
| A needed document or tool is missing | Name it and its effect. Stop the affected work |
| Requirements conflict | Show both, and ask |
| Implementation fails partway | Keep valid work, and report the true state: what works, what does not, and what remains |
| Required verification cannot be completed | `PENDING_VERIFICATION`, or `BLOCKED` if nothing more can be done. Never claim readiness for review |
