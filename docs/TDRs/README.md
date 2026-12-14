# Technical Decision Records

Significant technical decisions for RateCraft. Requirement and rule identifiers are defined in the [PRD](../PRDs/README.md); the resulting structure is in [System Architecture](../engineering/system-design/architecture.md) and [System Design](../engineering/system-design/README.md), and rules for applying them are in the [Engineering Standards](../engineering/engineering-standards/README.md).

| ID | Decision | Approved as | Status |
| --- | --- | --- | --- |
| [TDR-01](TDR-01-frontend-only-conventional-react-application.md) | Frontend-only conventional React application | TD-02 (revised), constraints | Accepted, revised 2026-12-13 |
| [TDR-02](TDR-02-technology-stack-and-dependencies.md) | Technology stack and dependencies | Approved stack, OQ-09, OQ-19, OQ-20 | Accepted |
| [TDR-03](TDR-03-financial-precision-with-decimaljs.md) | Financial precision with Decimal.js | TD-01, OQ-02 | Accepted |
| [TDR-04](TDR-04-state-with-context-usereducer-and-session-storage.md) | State with Context, useReducer, and Session Storage | TD-03, OQ-07, OQ-09, OQ-23, OQ-24 | Accepted |
| [TDR-05](TDR-05-validation-with-zod-and-error-handling.md) | Validation with Zod and error handling | TD-04, OQ-03 | Accepted |
| [TDR-06](TDR-06-shared-financial-helper-functions.md) | Shared financial helper functions | TD-02 (revised), BD-06 | Accepted, revised 2026-12-13 |
| [TDR-07](TDR-07-charts-with-recharts.md) | Charts with Recharts | TD-05, OQ-39, OQ-40 | Accepted, revised 2026-12-14 |
| [TDR-08](TDR-08-client-side-pdf-from-the-rendered-report.md) | Client-side PDF from the rendered report | TD-06, OQ-08 | Accepted, verified 2026-12-13; Edge accepted from Chrome's result |
| [TDR-09](TDR-09-automated-and-manual-testing.md) | Automated and manual testing | TD-07, OQ-10, OQ-20 to OQ-22, OQ-31 | Accepted |
| [TDR-10](TDR-10-centralized-theming-with-semantic-tokens.md) | Centralized theming with semantic tokens | OQ-11 to OQ-18 | Accepted |
| [TDR-11](TDR-11-static-hosting-with-github-and-vercel.md) | Static hosting with GitHub and Vercel | OQ-25 | Accepted |

Each record has its own file. New decisions are added as a new file and a new row in this table.
