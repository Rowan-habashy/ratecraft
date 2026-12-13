# TDR-09 — Automated and manual testing

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** All FRs, NFR-01, NFR-03, NFR-05 to NFR-07, NFR-09

**Context and problem.** Financial errors are the greatest risk, while PDF appearance and browser behavior cannot be judged well by unit tests.

| Alternative | For | Against |
| --- | --- | --- |
| **Vitest, React Testing Library, and manual checks** | Fast, shares the Vite setup, covers the main risks | Browser checks are repeated by hand |
| Adding Playwright end-to-end tests | Automates real browsers | Extra dependency and upkeep for one short journey |
| Manual testing only | No setup | Cannot cover thousands of boundary cases |

**Decision and rationale.** Put most automated tests on the financial helpers: reference examples, limits, and invariants checked over many generated inputs with a fixed seed. Keep all tests in one `tests/` folder, separated into unit and component tests. Use component tests for the wizard, report, simulator, and recovery. Check browsers, both themes, accessibility, and PDFs with a manual checklist. Financial and validation logic needs full branch and function coverage; other code follows acceptance criteria. One local command runs all automated checks. Details are in the [Engineering Standards](../engineering/engineering-standards/testing.md).

**Trade-offs.** Less end-to-end automation, in exchange for a small and fast test suite.

**Risks and mitigations.** Manual checks are skipped → the checklist refers to acceptance criteria and is completed before release. Generated tests hide a shared mistake → fixed examples in the documentation were calculated independently with exact fractions.

**Consequences and limitations.** `jsdom` does not draw layouts, so charts and PDFs are only verified visually in real browsers.
