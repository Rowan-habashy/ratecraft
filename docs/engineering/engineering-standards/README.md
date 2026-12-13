# Engineering Standards

The single source of truth for how RateCraft code is written, tested, reviewed, and finished.

**These standards are mandatory** for task planning, grooming, implementation, code review, and finalization. They do not repeat decisions made elsewhere:

| Topic | Source |
| --- | --- |
| Financial rules, limits, invariants, scope | [PRD](../../PRDs/README.md) |
| Acceptance criteria | [User Stories](../../user-stories.md) |
| Technology choices and reasons | [Technical Decision Records](../../TDRs/README.md) |
| Folders and import rules | [System Architecture](../system-design/architecture.md) |
| State, session, report, and PDF behavior | [System Design](../system-design/README.md) |
| Appearance, interaction, and accessibility rules | [Design System](../design-system/README.md) |

If these standards conflict with one of these, stop and raise it. Do not choose silently.

## How to read it

- **Must** rules apply to every change. Breaking one blocks completion.
- **When justified** rules are tools, not goals. Using one needs a reason that can be stated in a sentence: a measurement, a real second use, or a requirement.

An exception to a Must rule needs the product owner's approval and a short comment in the code explaining why.

## Documents

| Document | Responsibility |
| --- | --- |
| [Principles](principles.md) | Engineering principles, avoiding overengineering, and rationale |
| [React](react.md) | Components, hooks, rendering performance, and state |
| [Code quality](code-quality.md) | TypeScript, naming, financial logic, and dependencies |
| [Testing](testing.md) | What to test, test rules, coverage, and evidence |
| [Reliability and security](reliability-and-security.md) | Errors, recovery, security, and privacy |
| [Quality gates](quality-gates.md) | Automated checks, review checklist, and Definition of Done |
