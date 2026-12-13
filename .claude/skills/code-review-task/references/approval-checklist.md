# Prerequisites, Approval, and Outcomes

1. [Prerequisites](#1-prerequisites)
2. [Approval checklist](#2-approval-checklist)
3. [Outcomes and status](#3-outcomes-and-status)

## 1. Prerequisites

| ID | Prerequisite | If it is missing |
| --- | --- | --- |
| R1 | The task exists and was groomed as READY | Stop. Return it to `groom-task` |
| R2 | It is In Progress and has an Implementation Record | Stop. Return it to `implement-task` |
| R3 | The latest implementation outcome is READY_FOR_REVIEW | Review for defects only if useful. It cannot be approved |
| R4 | The code can be inspected, and its scope can be identified | Say what is missing, and ask |
| R5 | Relevant documentation and required dependencies are available | Name the gap. Do not approve what it affects |
| R6 | Verification results are recorded, or their absence is explained | Continue, and treat the missing ones as not executed |

If the task is Completed, do not change it. Report any problem as a possible follow-up through `task-planning`.

## 2. Approval checklist

Mark each **Passed**, **Failed**, **Not Executed**, or **Not Applicable**, with evidence or a reason. Unavailable evidence is never a pass.

| ID | Check |
| --- | --- |
| A1 | Approved requirements are implemented, and nothing outside the scope was added |
| A2 | Every acceptance criterion was verified separately and is satisfied |
| A3 | Financial results, rounding, limits, recommendations, and invariants are correct, with an independent calculation |
| A4 | Approved technical decisions and architecture are respected |
| A5 | Engineering Standards are followed, with no unnecessary complexity |
| A6 | Components have clear responsibilities and can be tested |
| A7 | Hooks and state are correct |
| A8 | Rendering risks are acceptable, and each optimization has a reason |
| A9 | Design System requirements are satisfied, judged from the rendered result |
| A10 | Accessibility requirements are satisfied |
| A11 | Security, privacy, and error handling requirements are satisfied |
| A12 | Tests are sufficient, meaningful, and not weakened |
| A13 | Dependencies are approved, needed, and consistent with the lockfile |
| A14 | Mandatory checks were run independently on the reviewed code, and pass |
| A15 | Deviations were approved and documented |
| A16 | No blocking finding or undecided Medium finding is open |

- A2 excludes the criterion about the overall Definition of Done, which finalization checks.
- A14 can pass with failures that existed before, only if evidence shows that they are unrelated and do not affect this task.
- A manual check that needs the user or another device may be performed by them. Record who did it, when, and what they saw.

**Approve only when no check is Failed or Not Executed.**

## 3. Outcomes and status

Choose the **first** that applies. List every finding and question regardless of the outcome.

| Outcome | When | Task status | Next |
| --- | --- | --- | --- |
| `NEEDS_REPLANNING` | Approved requirements or the plan need substantial change | Blocked | `groom-task`, which involves `task-planning` if needed |
| `NEEDS_CLARIFICATION` | A material decision by the user is needed before the work can be judged or fixed | Blocked if it prevents progress; otherwise In Progress | The user, and then review again |
| `CHANGES_REQUESTED` | A blocking finding is open | In Progress | `implement-task` |
| `BLOCKED` | A dependency or decision prevents the review from finishing | Blocked | Whoever can remove the blocker |
| `PENDING_VERIFICATION` | No blocking finding, but a mandatory check is incomplete | In Progress | Run the named checks |
| `APPROVED` | Every approval check is satisfied | In Progress | `finalize-task` |

- If the only thing missing is the decision to fix or defer a Medium finding, ask before choosing the outcome. Without an answer, use `NEEDS_CLARIFICATION` and keep the task In Progress.
- A task set to Blocked goes through `groom-task` before implementation continues.
- Only these statuses exist: Planned, Blocked, Ready, In Progress, Completed, Superseded.
