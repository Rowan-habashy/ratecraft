<!--
Two forms. The report goes in the reply, not in a separate file. The record goes at the end of the task file.
Report: keep the order, be brief, and shorten a section to one line when there is little to say.
-->

# Form 1 — Report

## Grooming Report — Txxx

### Task Summary

*Problem, objective, and planned approach in two or three sentences.*

### Current State

*What the relevant documentation says now, and what the code does now. If there is no code, say how that was confirmed.*

### Change Detection

*Method: Git revisions compared, or content compared directly.*

| Planned | Now | Type | Evidence |
| --- | --- | --- | --- |
| *…* | *…* | *Confirmed Finding / Potential Risk / Unresolved Question* | *Document section, file:line, or test result* |

### Product Grooming

*Requirements, financial rules, scope, edge cases, and criteria.*

### Technical Grooming

*Architecture, components, hooks, state, validation, security, and steps.*

### Design and Engineering Review

*Design System, standards, testability, rendering, and unnecessary complexity.*

### Impact Analysis

| Affected | Why | Confirmed or potential | Risk and mitigation |
| --- | --- | --- | --- |
| *…* | *…* | *…* | *…* |

### Testing and Verification

*Required tests, missing methods, and starting results. Name the commands that were run, or write "No checks were run" and why.*

### Proposed Task Changes

| Section | Change | Needs approval? |
| --- | --- | --- |
| *…* | *…* | *Yes, because … / No* |

### Technical Trade-offs

*Only where a real choice remains. Otherwise: "None. Approved decisions cover the approach."*

### Open Questions

| Question | Type | Why and evidence | Options and trade-offs | Recommendation | Blocking? |
| --- | --- | --- | --- | --- | --- |
| *…* | *…* | *…* | *…* | *…* | *…* |

### Definition of Ready

| Area | Passed | Failed | Not Applicable |
| --- | --- | --- | --- |
| Product (P1–P6) | *…* | *…* | *…* |
| Technical (TR1–TR7) | *…* | *…* | *…* |
| Design and engineering (D1–D6) | *…* | *…* | *…* |
| Verification (V1–V5) | *…* | *…* | *…* |

*List check identifiers. Explain every failure, every Not Applicable, and significant passes with evidence.*

### Grooming Status

**Outcome:** *READY / NEEDS_CLARIFICATION / NEEDS_REPLANNING / BLOCKED / ALREADY_IMPLEMENTED / OBSOLETE*
**Task status:** *before → after, or "proposed" until applied*
**Why:** *one or two sentences.*
**Next step:** *…*

### References

*Documents, tasks, and code locations used as evidence.*

# Form 2 — Grooming Record in the task file

<!-- Add after Open Questions. One dated entry per grooming, newest first. Never delete earlier entries. -->

## Grooming Record

### YYYY-MM-DD — OUTCOME

- **Compared with:** *documentation and code revision, or "Git history not available; content compared on this date"*
- **Main findings:** *…*
- **Changes made:** *…, or "None"*
- **Decisions:** *what was decided, by whom, and when, or "None needed"*
- **Definition of Ready:** *all applicable checks passed, or the failed checks with reasons*
- **Remaining:** *blockers or non-blocking questions, or "Nothing"*
