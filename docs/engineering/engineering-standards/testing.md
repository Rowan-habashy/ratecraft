# Testing

[← Engineering Standards index](README.md)

**Every component must be testable. Not every component needs its own test.** Write a test when behavior, complexity, or risk justifies it.

### What to test

| Subject | Covers | Level |
| --- | --- | --- |
| Calculations, rounding, recommendation | Documented examples, one cent either side of each boundary, smallest and largest inputs | Unit, required |
| Financial invariants | INV-01 to INV-11 over many generated inputs with a fixed seed | Unit, required |
| Schemas | Every limit, just inside and just outside; invalid formats; damaged sessions | Unit, required |
| Formatting | Negative, very large, and very small values | Unit, required |
| Reducer | Every action, reset, simulation isolation | Unit, required |
| Custom hooks | What they return after inputs or actions change | Through a component, or alone if reused |
| Wizard, report, simulator | What a user sees and can do, including errors and empty states | Component, required |
| Critical journeys | Complete offer report; pricing-only report; edit and recalculate; simulate and reset; refresh and continue | Integration, required |
| Theme | First visit, choice, saving, blocked or unknown storage, session unchanged | Component, required |
| Failures | Storage blocked, PDF failure, unexpected error | Component, required |
| Simple display components | Covered by the screens that use them | No separate test needed |
| Accessibility | Keyboard, screen reader, and zoom by hand; Lighthouse or the axe browser extension on every screen in both themes (OQ-21) | Manual, required |
| Browsers and PDF | Checklists in [System Design](../system-design/testing-and-traceability.md#testing) | Manual, required |

Integration tests are kept in `tests/components/` and use real reducers, schemas, and helpers.

### Rules: must

1. Test what is observable: results, visible text, roles, and downloads. Do not test internal state, hook calls, or class names.
2. Find elements the way users do, by role and label. If that is difficult, the component probably has an accessibility problem.
3. Start the test name with the acceptance criterion it proves, such as "AC-06.5 …". Searching for an identifier then shows its evidence.
4. Tests are independent and repeatable: no shared changes, order, real time, network, or unseeded randomness. Storage is cleared between tests.
5. Replace only what the test environment cannot do, such as PDF capture, downloads, and the device theme. Never replace financial helpers.
6. Expected amounts are written as values from the documentation. They are not calculated with the code being tested.
7. A shared render function supplies the required providers. It uses the real ones.
8. Every fixed defect gets a test that fails without the fix.

### Coverage

Calculation, recommendation, Decimal, and schema files need **100% branch and function coverage** (OQ-20, OQ-31). Functions count as well, because a formula without conditions has no branches. There is no percentage for other code, because acceptance criteria decide what is tested. Coverage shows what was not run; it does not prove that results are right. A test without a meaningful check is a defect.

### Evidence

Every implemented acceptance criterion has evidence: a passing test that names it, or a recorded manual check with date, browser, and result. A story's status changes from "Not implemented" only when all its criteria have evidence.
