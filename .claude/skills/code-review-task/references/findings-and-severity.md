# Findings and Severity

1. [Confirm first](#1-confirm-first)
2. [Severity](#2-severity)
3. [Blocking](#3-blocking)
4. [Writing a finding](#4-writing-a-finding)
5. [Finding status](#5-finding-status)

## 1. Confirm first

| Type | Meaning | Can it block? |
| --- | --- | --- |
| **Confirmed defect** | You can name the input or situation and the wrong result, from code you read or a check you ran | Yes |
| **Potential risk** | Plausible, but not shown. Say what would confirm it | Not by itself. If it concerns a mandatory requirement, that requirement is unverified, and the outcome is `PENDING_VERIFICATION` |
| **Suggestion** | Optional improvement | No |

Not findings: personal preference, a principle "violated" without a consequence, an extra re-render with no noticeable effect, or a missing abstraction that nothing needs.

## 2. Severity

Choose by the worst realistic effect, not by the size of the fix.

| Severity | Effect | RateCraft examples |
| --- | --- | --- |
| **Critical** | Wrong financial results, broken core business rule, serious privacy or security problem, crash in an essential journey, or significant data loss | Price a cent too low at a rounding boundary; simulation changes the original report; amounts sent to another service |
| **High** | Failed acceptance criterion, broken journey, significant regression, material architecture violation, serious state defect, missing critical tests, or verified significant slowness | No test for the minimum-price boundary; recovery loses an input; a component has its own copy of a formula |
| **Medium** | Meaningful weakness in maintainability, testability, reliability, accessibility, performance, standards, or design consistency | Color outside the tokens; effect that copies derived state; error not linked to its field |
| **Low** | Minor, with limited effect | Unclear local name; small leftover cleanup |
| **Suggestion** | Optional | A simpler equivalent expression |

If an example also breaks an acceptance criterion, it is at least High.

## 3. Blocking

| Severity | Blocks approval |
| --- | --- |
| Critical, High | Always |
| Medium | When it breaks a mandatory requirement or Must rule, or creates a real correctness or reliability risk. Otherwise it may be deferred, but only with the user's explicit approval |
| Low | Only when it breaks a mandatory requirement |
| Suggestion | Never |

- A blocking finding cites the requirement, decision, or rule it breaks.
- A non-blocking Medium finding without approved deferral remains Open and prevents approval. Ask the user: fix or defer?
- Open Low findings and Suggestions do not prevent approval, but they stay listed.
- Never lower a severity so that the task passes, or raise it to get attention.

## 4. Writing a finding

Number findings within the task: CR-001, CR-002, and so on. Continue the numbering in later reviews, and never reuse one. From outside the task, write the task number too: T004/CR-002.

Someone who has not read the review should be able to act on it.

```markdown
#### CR-001 — Minimum price can round down
- **Severity:** Critical · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Financial correctness · **Status:** Open
- **Location:** `frontend/src/helpers/example.ts:42`
- **Problem and evidence:** For [input], the function returns [amount]. Calculated independently from the rule, it is [amount].
- **Expected / actual:** [amount from the rule] / [amount observed]
- **Impact:** A user could accept an offer below their minimum rate.
- **Source:** [rule and criterion identifiers]
- **Recommended fix:** Use the shared round-up function for this price.
- **Verify by:** Unit test one cent either side of the boundary.
```

Describe the fix in words. A few words of code are fine when they prevent misunderstanding, but not a rewritten implementation.

**Order:** by severity, and then by impact: financial correctness, security and privacy, function, acceptance criteria, reliability, architecture and standards, tests, accessibility, rendering, maintainability and complexity, design consistency, and suggestions.

## 5. Finding status

| Status | When |
| --- | --- |
| **Open** | Recorded and not verified as fixed |
| **Resolved** | You verified the fix in the code and with a check. Record the evidence |
| **Deferred with Approval** | The user explicitly agreed. Record the date, the reason, and any follow-up. Never for Critical or High findings |
