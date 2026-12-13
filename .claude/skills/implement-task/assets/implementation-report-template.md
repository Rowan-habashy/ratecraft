<!--
Two forms. The record goes in the task file, after the Grooming Record, and holds the evidence.
The report goes in the reply and may refer to the record for details. Do not create a separate report file.
Never write a result that was not observed.
-->

# Form 1 — Implementation Record in the task file

<!-- One dated entry per implementation session, newest first. Never delete earlier entries. -->

## Implementation Record

### YYYY-MM-DD — OUTCOME

**Started from:** *initial status, code revision or "Git history not available", and baseline check results*

**Summary:** *what now works*

**Files**

| File | Change | Responsibility |
| --- | --- | --- |
| *path* | *Created / Modified / Deleted* | *…* |

**Decisions applied:** *TDR-…, BD-…, UX-…, OQ-…*

**Approved deviations:** *what, why, and who approved it when. Or "None".*

**Acceptance criteria**

| Criterion | Method | Actual result | Evidence | Status |
| --- | --- | --- | --- | --- |
| *1 (AC-…)* | *Test or manual check* | *What was observed* | *Test name, or date, browser, and what was checked* | *Passed / Failed / Not Executed / Not Applicable* |

**Tests added or updated:** *…*

**Commands run**

| Command | Result |
| --- | --- |
| *exact command* | *for example: 84 tests passed, 0 failed* |

**Manual checks:** *what, where, and result*

**Not executed:** *check, reason, and what is needed to run it. Or "None".*

**Self-review:** *problems found and fixed; problems left, and why*

**Handoff checklist:** *H1–H12: passed, failed, not executed, and not applicable, with reasons*

**Limitations, open questions, and follow-ups:** *… Or "None".*

**For the reviewer:** *where to start, the riskiest part, and anything unusual*

# Form 2 — Report in the reply

## Implementation Report — Txxx

### Implementation Outcome and Task Status

*Outcome, status, and the reason. Put any failed or unexecuted check here as well, so that it cannot be missed.*

### Task Summary

*Approved problem, objective, and scope.*

### Readiness Validation

*Initial status, grooming result, and prerequisites S1–S8.*

### Implementation Summary

*What was built, and how it satisfies the task.*

### Files Changed

*Grouped by responsibility for larger changes.*

### Business Requirements Coverage

*Stories, requirements, and financial rules covered.*

### Technical Decisions

*Decisions applied.*

### Design System and Engineering Standards

*Only what is noteworthy: components reused, states, accessibility, hooks, rendering.*

### Deviations from the Approved Plan

*Approved deviations, or "No deviations occurred."*

### Acceptance Criteria Results

*Table as in the record, or a count with every criterion that did not pass listed.*

### Testing and Verification

*Tests; commands with actual results for tests, types, linting, and build; manual checks; and checks not executed.*

### Implementation Self-Review

*Significant findings and what was fixed.*

### Open Questions

*Or "None".*

### Remaining Risks and Limitations

*Including possible follow-up tasks.*

### Implementation Handoff Readiness

*Result of H1–H12.*

### References

*Task, documents, and code locations.*

**Next step:** *normally `code-review-task`.*
