# TDR-05 — Validation with Zod and error handling

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** FR-06, NFR-03, NFR-06 · **Decisions:** TD-04, BD-08, OQ-03

**Context and problem.** Inputs arrive as text and stored sessions could be damaged. Nothing invalid may reach a calculation, and the limits must be the same everywhere.

| Alternative | For | Against |
| --- | --- | --- |
| **Zod schemas using shared limits** | One definition for checks, messages, and types | Extra dependency |
| Handwritten checks | No dependency | Repeated and easy to make inconsistent |
| HTML input attributes only | Free | Different in each browser; cannot check stored data |
| Zod with a form library | Less form code | Second source of state beside the reducer |

**Decision and rationale.** Each limit is defined once, in `constants/`. Zod schemas use those limits to check the text format, decimals, and range, and then produce Decimal values. The same offer schema serves the wizard and the simulator. A separate schema checks the stored session.

| Error | Handling |
| --- | --- |
| Invalid input | Message beside the field; the result that needs it is hidden |
| Damaged session | Discard, open home, show a notice |
| Storage unavailable | Continue without recovery, show a notice |
| PDF failure | Keep the report, show an error with retry |
| Unexpected error | An error boundary offers a reload; the saved session is then restored. If it fails again, the user can start over |

**Trade-offs.** Fields use text inputs with a decimal keypad hint, not number inputs. This gives full control over format, at the cost of handling it ourselves.

**Risks and mitigations.** Schema limits could differ from the documentation → boundary tests cover every row of US-10.

**Consequences and limitations.** Financial helpers assume validated values but still refuse a zero divisor, as a safeguard against programming mistakes.
