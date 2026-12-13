<!--
Two forms. The record goes in the task file, after the Code Review Record.
The report goes in the reply. Do not create a separate report file.
Write only verified results, addresses, and identifiers. Use "Not available" rather than a guess.
-->

# Form 1 — Finalization Record in the task file

<!-- One dated entry per stage that is committed: READY_FOR_PR, and later FINALIZED. Newest first. Never delete earlier entries. -->

## Finalization Record

### YYYY-MM-DD — READY_FOR_PR

**Review approval:** *date of the approved review, and how the code was confirmed unchanged*

**Acceptance criteria**

| Criterion | Expected | Method | Actual result | Evidence | Status |
| --- | --- | --- | --- | --- | --- |
| *1 (AC-…)* | *…* | *…* | *…* | *… (reused from the review, if so)* | *Passed / Failed / Not Executed / Not Applicable* |

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| *…* | *…* | *…* |

**Definition of Done:** *DOD-01 to DOD-09, with reasons for anything not passed*

**Documentation updated:** *… Or "None needed".*

**Related stories:** *US-…, and which of their criteria this task covers*

**Branch:** *…*

**Approved limitations:** *… Or "None".*

**Still to verify:** *pull request checks, preview, merge, and production*

### YYYY-MM-DD — FINALIZED

**Pull request:** *address, merge date, and merge commit*
**Preview:** *address, commit, and what was checked*
**Production:** *address, deployed commit, and what was checked*
**Definition of Done:** *all 18 checks passed, or not applicable with reasons*
**Story status:** *stories changed, with the tasks that cover every criterion. For others, what is still missing*
**Follow-ups:** *… Or "None".*

# Form 2 — Report in the reply

## Finalization Report — Txxx

**Outcome:** *…*
**Task status:** *…*
**Next action:** *who does what*
**Blockers:** *… Or "None".*

| Item | Result |
| --- | --- |
| Acceptance criteria | *count passed, and every one that did not pass* |
| Final verification | *actual results, and checks not executed* |
| Code review | *outcome and date* |
| Documentation | *files updated, or "None needed"* |
| Commit | *identifier* |
| Branch | *…* |
| Pull request | *address and state* |
| Preview | *address, state, and commit* |
| Production | *address and state, or "After the merge"* |
| Limitations | *… Or "None".* |
