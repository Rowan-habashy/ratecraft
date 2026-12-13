# Quality gates

[← Engineering Standards index](README.md)

### Automated checks

One local npm command runs everything in this order and stops at the first failure (OQ-22): `npm run check` in `frontend/`, or `npm --prefix frontend run check` from the repository root.

1. Formatting check
2. Linting without warnings
3. Type checking
4. All tests, with required coverage
5. Production build

Hosted automation, such as GitHub Actions, needs separate approval. Vercel builds (TDR-11) publish the application and do not replace this check.

### Review checklist

| Gate | The reviewer confirms |
| --- | --- |
| **Correct** | Acceptance criteria are met and have evidence |
| **Financially accurate** | Rules, rounding, and invariants match the PRD; no duplicated or embedded calculation |
| **In scope** | Only the requested change; no unrelated edits or extra features |
| **Simple** | No unnecessary abstraction, hook, context, or memoization; principles in [Principles in practice](principles.md#principles-in-practice) are followed sensibly |
| **Readable** | Clear names, focused functions, comments that explain why |
| **Separated** | Code is in the right folder, and imports follow the rules |
| **Type-safe** | No `any`, unsafe assertion, or hidden missing value |
| **Hooks and state** | Complete dependencies, cleanup, no effect for derived values, no duplicated state |
| **Performance** | No avoidable repeated work; each optimization has a reason |
| **Tested** | Meaningful tests of behavior and boundaries; components can be tested |
| **Reliable** | Failures are handled, and work is not lost |
| **Private and secure** | No financial data in logs, addresses, or requests |
| **Accessible and consistent** | The [Design System checklist](../design-system/accessibility-and-review.md#review-checklist) is complete |
| **Dependencies** | None added without approval; none unused |
| **Documented** | Affected documents still match the code |

Comments are either **blocking**, citing a Must rule or requirement, or **suggestions**. Personal preference does not block.

### Definition of Done

A task is done only when **all** of these are true:

- [ ] Every acceptance criterion in its scope has evidence
- [ ] The full local check passes
- [ ] Required manual checks are done and recorded: both themes, keyboard, 360 px, browsers, and PDF where affected
- [ ] The review checklist is complete, with no blocking comments
- [ ] Documentation and story status are updated
- [ ] No known defect is left unreported

**If a required check fails or was not performed, the task is not done.** Report what is missing. Do not describe it as complete "except for" something, and do not weaken a test or rule to make it pass. A check that does not apply is marked as not applicable, with a reason.
