# Prerequisites, Definition of Done, and Outcomes

1. [Prerequisites](#1-prerequisites)
2. [Definition of Done checklist](#2-definition-of-done-checklist)
3. [Outcomes and status](#3-outcomes-and-status)

## 1. Prerequisites

| ID | Prerequisite | If it is missing |
| --- | --- | --- |
| F1 | The task exists and was groomed as READY | `groom-task` |
| F2 | Its latest implementation outcome is READY_FOR_REVIEW | `implement-task` |
| F3 | Its latest review outcome is APPROVED, and covers the latest implementation | `code-review-task` |
| F4 | Blocking findings are Resolved, and deferrals are approved | `implement-task`, or the user |
| F5 | No blocking question is open | The user |
| F6 | The reviewed code is unchanged | `code-review-task` |
| F7 | The repository, remote, and needed access exist | Bootstrap, or the user. Local checks can continue |

## 2. Definition of Done checklist

This applies the project's [Definition of Done](../../../../docs/engineering/engineering-standards/quality-gates.md#definition-of-done) and adds integration and deployment. If the two ever differ, the project document decides.

Mark each check **Passed**, **Failed**, **Not Executed**, or **Not Applicable**, with evidence or a reason.

### Before the pull request

| ID | Check |
| --- | --- |
| DOD-01 | Every acceptance criterion in scope is satisfied, with evidence |
| DOD-02 | Financial rules and invariants are preserved |
| DOD-03 | Relevant user journeys are verified |
| DOD-04 | Approved decisions, architecture, Engineering Standards, and Design System are followed, according to the approved review |
| DOD-05 | Required tests exist, and the full local check passes on the final files |
| DOD-06 | Required manual checks are recorded: themes, keyboard, 360 px, browsers, and PDF where affected |
| DOD-07 | The review is APPROVED, its blocking findings are resolved, and the code is unchanged since |
| DOD-08 | Deviations are approved and documented, and no known defect is unreported |
| DOD-09 | Affected documentation, references, and the index are synchronized |

### Integration

| ID | Check |
| --- | --- |
| DOD-10 | Only this task's changes are committed, with no secrets, and pushed |
| DOD-11 | The pull request targets `main` and contains only approved changes |
| DOD-12 | Required pull request checks pass |
| DOD-13 | The preview of the latest commit succeeded and was checked |

### After the merge

| ID | Check |
| --- | --- |
| DOD-14 | The pull request is merged, and `main` contains its changes |
| DOD-15 | The production deployment of that commit succeeded |
| DOD-16 | Relevant production smoke checks pass |
| DOD-17 | Story status reflects verified functionality |
| DOD-18 | The task records are complete, and the status and index agree |

- DOD-01 to DOD-09 must hold before the pull request is opened, and DOD-10 to DOD-13 before the merge.
- **Completed** needs all 18 to be Passed or Not Applicable.
- Not Applicable means that the check has no meaning for this task. "Could not be run" is Not Executed. For example, a task that changes only documentation has no financial check, but its preview and production deployments still exist and need to succeed.
- The bootstrap commit has no pull request or preview. For the setup task that uses it, DOD-11 to DOD-13 are Not Applicable, with that reason.

## 3. Outcomes and status

These are finalization outcomes, not task statuses. Report the one that describes the current state.

| Outcome | When | Task status | Next |
| --- | --- | --- | --- |
| `CHANGES_REQUIRED` | Code must change, or must be reviewed again | In Progress | `implement-task`, and then `code-review-task` |
| `BLOCKED` | Access, settings, the bootstrap, or a decision prevents progress | Blocked if nothing can continue; otherwise In Progress | Whoever can remove it |
| `READY_FOR_PR` | DOD-01 to DOD-09 hold | In Progress | Commit, push, and open the pull request |
| `PR_OPENED` | The pull request exists, and its checks have not been examined yet | In Progress | Verify checks and preview |
| `PREVIEW_PENDING` | The preview is not verified | In Progress | Check it again |
| `READY_TO_MERGE` | DOD-01 to DOD-13 hold | In Progress | The user approves the merge |
| `PENDING_PRODUCTION_VERIFICATION` | Merged, but production is not verified | In Progress | Verify production |
| `FINALIZED` | Every check holds | Completed | None |

- Waiting for approval, a merge, or a deployment is not Blocked.
- If only access or setup is missing, keep the task In Progress and record the blocker. This avoids sending finished work back through grooming.
- New commits on the pull request cancel `READY_TO_MERGE` until they are verified.
- Only these statuses exist: Planned, Blocked, Ready, In Progress, Completed, Superseded.
