<!--
Two forms. The record goes in the task file, after the Implementation Record, and holds the evidence.
The report goes in the reply and may refer to the record for detail. Do not create a separate report file.
Keep the order. Shorten an area without findings to one line, such as "No findings" or "Not applicable, because …".
-->

# Form 1 — Code Review Record in the task file

<!-- One dated entry per review, newest first. Never delete or rewrite earlier entries. -->

## Code Review Record

### YYYY-MM-DD — OUTCOME

**Scope:** *first review or re-review; code revision, or "Git history not available; reviewed from the file list"; independence, if the same session implemented it*

**Files reviewed:** *…*

**Findings:** *complete entries in the form from the severity guide, or "None"*

**Earlier findings** *(re-review only)*

| Finding | Status | Evidence |
| --- | --- | --- |
| *CR-001* | *Open / Resolved / Deferred with Approval* | *Code location and check* |

**Acceptance criteria**

| Criterion | Expected | Method | Actual result | Evidence | Status |
| --- | --- | --- | --- | --- | --- |
| *1 (AC-…)* | *…* | *…* | *…* | *…* | *Passed / Failed / Not Executed / Not Applicable* |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| *exact command, calculation, or manual check with browser and theme* | *what was observed* | *Passed / Failed / Not Executed / Not Applicable* |

**Approval checklist:** *A1–A16: passed, failed, not executed, and not applicable, with reasons*

**Approved deviations:** *what, who approved it, and when. Or "None".*

**Remaining risks and limitations:** *… Or "None".*

**Next action:** *who does what*

# Form 2 — Report in the reply

## Code Review Report — Txxx

### Executive Summary

*Outcome, overall quality, and the most important risk, in a few sentences.*

### Review Scope

*Files, documents, revisions, and limits of the review.*

### Findings Summary

| Severity | Blocking | Non-blocking |
| --- | --- | --- |
| Critical | *0* | — |
| High | *0* | — |
| Medium | *0* | *0* |
| Low | *0* | *0* |
| Suggestion | — | *0* |

### Review Findings

*Complete entries, ordered by severity and impact.*

### Acceptance Criteria Review

*Table as in the record, or a count with every criterion that did not pass listed.*

### Financial Correctness Review

*Values calculated independently, compared with the results of the application.*

### Architecture and Engineering Standards Review

### React and Performance Review

### Design System and Accessibility Review

### Security and Reliability Review

### Test Quality Review

### Independent Verification

*Commands and actual results, manual checks, failures, checks not executed, and limits.*

### Approved Deviations

### Remaining Risks and Limitations

*Including deferred findings and possible follow-up tasks.*

### Code Review Approval Checklist

*Result of A1–A16.*

### Review Outcome

**Outcome:** *…*
**Task status:** *…*
**Why:** *…*
**Next action:** *…*

### References

*Task, documents, code locations, and tests.*
