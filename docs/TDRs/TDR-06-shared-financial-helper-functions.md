# TDR-06 — Shared financial helper functions

[← TDR index](README.md)

**Status:** Accepted, revised 2026-12-13 · **Requirements:** FR-01 to FR-05, FR-07 to FR-09, NFR-01, NFR-08, NFR-09 · **Rules:** BR-01 to BR-17

**Context and problem.** The wizard, report, simulator, and PDF show the same results. Any difference between them would destroy trust.

| Alternative | For | Against |
| --- | --- | --- |
| **Pure functions in `helpers/`** | One source, easy to test, no hidden state, no extra structure | Callers must pass all inputs |
| Calculations in hooks or components | Close to where they are used | Duplicated; tests need React |
| A separate module for each calculator | Small units | They share inputs and intermediate values, so rules would be split or repeated |
| A service layer or class | Familiar in larger systems | Adds a wrapper around functions that need no state |
| General rules engine | Configurable rules | Far too much for three outcomes |

**Decision and rationale.** Keep financial logic in plain functions that do not import React, separated by concern:

| Helper | Contains |
| --- | --- |
| Decimal | Configuration and rounding (TDR-03) |
| Calculations | All pricing and offer formulas |
| Recommendation | The three outcomes and the facts behind them |
| Formatting | Display only; its output is never used in a calculation |

Pricing and offer results come from separate functions, so a report without an offer is a normal result. The simulator calls the same offer function with a different offer. One hook connects validated inputs to these helpers, and report components write the sentences.

**Trade-offs.** Results are derived again when an input changes, instead of being stored. This costs little and removes a whole class of outdated-result errors.

**Risks and mitigations.** An error affects every screen at once → the reference examples and all PRD invariants are tested automatically. The hook could start to contain formulas → it may only validate, call helpers, and return results.

**Consequences and limitations.** The PDF contains no calculations. The calculations helper is the one place to review when a formula changes.
