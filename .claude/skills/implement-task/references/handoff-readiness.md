# Prerequisites, Handoff Readiness, and Outcomes

1. [Prerequisites](#1-prerequisites)
2. [Handoff checklist](#2-handoff-checklist)
3. [Outcomes and status](#3-outcomes-and-status)

## 1. Prerequisites

All must hold before the first change, and again when resuming.

| ID | Prerequisite |
| --- | --- |
| S1 | The task exists, and its status is Ready, or In Progress when resuming |
| S2 | Its latest Grooming Record has the outcome READY, with the Definition of Ready satisfied |
| S3 | No blocking question is open |
| S4 | Predecessor tasks are Completed, and their needed results exist in the project |
| S5 | The technical decisions it relies on are still approved |
| S6 | Documentation and code have not changed in a way that invalidates the plan |
| S7 | The steps can be followed, the criteria can be verified, and tests are defined |
| S8 | Needed files and tools are accessible |

**One approved exception:** T002 (repository and hosting setup) depends on T001, which can only be completed after T002 publishes it. For T002, S4 is met by an `APPROVED` code review of T001. No other task may use this.

If one does not hold, do not begin. Report it and leave the status as it is; `groom-task` examines the task and sets the correct status.

## 2. Handoff checklist

Mark each **Passed**, **Failed**, **Not Executed**, or **Not Applicable**, with evidence or a reason.

| ID | Check |
| --- | --- |
| H1 | Everything in scope is implemented, and nothing outside it |
| H2 | Financial rules, rounding, and invariants are preserved |
| H3 | Approved technical decisions, folders, and import rules are followed |
| H4 | Design System requirements are applied, in both themes |
| H5 | Engineering Standards are followed: types, hooks, state, naming, errors, privacy |
| H6 | Required tests exist and check behavior |
| H7 | The full local check passes on the final code |
| H8 | Required manual checks were performed and recorded |
| H9 | Every acceptance criterion has Passed evidence, or is Not Applicable with a reason |
| H10 | Deviations were approved and recorded |
| H11 | Self-review is complete, and its confirmed problems are fixed |
| H12 | Remaining limitations are written down, and none prevents review |

- H9 excludes the criterion about the overall Definition of Done, which finalization checks.
- H7 can pass with failures that existed before, only if the baseline proves it and they do not affect this task. List them.

**Ready for review** means that no check is Failed or Not Executed.

## 3. Outcomes and status

These outcomes are separate from the task status. Choose the **first** that applies.

| Outcome | When | Task status |
| --- | --- | --- |
| `NEEDS_REPLANNING` | The approved plan is no longer suitable | Blocked. Return to `groom-task`, which involves `task-planning` if needed |
| `NEEDS_CLARIFICATION` | A material decision needs the user | Blocked if it prevents progress; otherwise In Progress |
| `BLOCKED` | A dependency, decision, or tool prevents further progress | Blocked |
| `IMPLEMENTATION_INCOMPLETE` | Approved work remains and can continue | In Progress |
| `PENDING_VERIFICATION` | All work is built, but a required check is failing, incomplete, or not run | In Progress |
| `READY_FOR_REVIEW` | Every handoff check is satisfied | In Progress. Hand over to `code-review-task` |

- This skill changes status only from Ready to In Progress, and from In Progress to Blocked.
- A task that became Blocked goes through `groom-task` before work continues, because the answer may change the plan. Its Implementation Record keeps the progress.
- Only these statuses exist: Planned, Blocked, Ready, In Progress, Completed, Superseded.
