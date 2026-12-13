# Definition of Ready and Grooming Outcomes

1. [Checklist](#1-checklist)
2. [Outcomes and status](#2-outcomes-and-status)

## 1. Checklist

Mark each check **Passed**, **Failed**, or **Not Applicable**. Give evidence for a pass when it is not obvious, and a reason for every failure and Not Applicable.

- Evidence that is unavailable is **Failed**.
- Not Applicable means the check has no meaning for this task, not that it was inconvenient.

### Product

| ID | Check |
| --- | --- |
| P1 | The problem still exists, and its expected outcome is clear |
| P2 | Business requirements are complete, and expected behavior has one interpretation |
| P3 | Relevant financial rules and edge cases are documented and referenced |
| P4 | In-scope and out-of-scope boundaries are clear |
| P5 | Acceptance criteria are measurable and match current requirements |
| P6 | Product references are valid and current |

### Technical

| ID | Check |
| --- | --- |
| TR1 | Every technical decision it relies on is approved and not replaced |
| TR2 | Steps can be followed as written, and respect the approved architecture |
| TR3 | The current code and its impact are understood |
| TR4 | Required predecessors are complete, and their needed results exist |
| TR5 | Reusable functionality is identified |
| TR6 | Validation and error handling are defined |
| TR7 | Security and privacy needs are addressed |

### Design and engineering

| ID | Check |
| --- | --- |
| D1 | Design System needs are identified: components, states, themes, responsive behavior |
| D2 | Engineering Standards are respected |
| D3 | Component responsibilities are clear, and components and helpers can be tested |
| D4 | State ownership and hooks are appropriate |
| D5 | Rendering risks were considered, without premature optimization or unnecessary abstraction |
| D6 | Accessibility and performance needs are defined |

### Verification

| ID | Check |
| --- | --- |
| V1 | Every acceptance criterion has a suitable verification method |
| V2 | Required documentation changes are synchronized |
| V3 | No blocking question remains |
| V4 | References and dependencies are current |
| V5 | The task index is in step with the task |

V5 is checked after the update in step 13.

**The task is Ready only when no check is Failed.**

**One approved exception:** T002 (repository and hosting setup) depends on T001, which can only be completed after T002 publishes it. For T002, an `APPROVED` code review of T001 is enough. No other task may use this.

For an **initialization task** in a repository without an application, TR3 covers the actual repository state, and TR5 is usually Not Applicable.

## 2. Outcomes and status

Choose the **first** row that applies, because the earlier ones make the later ones irrelevant.

| Outcome | When | Task status |
| --- | --- | --- |
| `OBSOLETE` | The need no longer exists | Unchanged until the user approves; then Superseded, with the reason |
| `ALREADY_IMPLEMENTED` | Evidence shows that the intended behavior exists | Unchanged. Pass the evidence to the finalization workflow, or to the user if there is none yet |
| `NEEDS_REPLANNING` | The approach or scope needs substantial change, or the task must be split | Blocked if something prevents replanning; otherwise Planned. Hand over to `task-planning` |
| `NEEDS_CLARIFICATION` | The user must answer a question that prevents correct implementation | Blocked |
| `BLOCKED` | A dependency, missing document, unreadable code, or another unresolved decision prevents implementation | Blocked |
| `READY` | No check is Failed | Ready |

- A Ready task that no longer passes loses that status, following the same table.
- An In Progress task keeps its status unless the user agrees to change it.
- Non-blocking questions do not prevent `READY`, but they are listed in the task.
- If a predecessor is not finished, the outcome is `BLOCKED`, even when everything else is good. Say that only the dependency remains, so that the next grooming can be short.
- Only these statuses exist: Planned, Blocked, Ready, In Progress, Completed, Superseded.
