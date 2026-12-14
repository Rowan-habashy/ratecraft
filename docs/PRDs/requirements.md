# Functional and Non-Functional Requirements

[← PRD index](README.md)

## Functional requirements

| ID | RateCraft must | Rules | Stories |
| --- | --- | --- | --- |
| FR-01 Hourly rate | Show both target hourly earnings and the minimum gross hourly rate | BR-01, BR-02 | US-01, US-02, US-10 |
| FR-02 Project pricing | Show labor, contingency, expense recovery, and their total, from the calculated or existing rate | BR-03 to BR-07, BR-15 | US-03, US-04, US-10 |
| FR-03 Net earnings | Show commission, net project earnings, and effective hourly earnings for an optional offer, including negative results | BR-08 to BR-10, BR-16 | US-05, US-08, US-10 |
| FR-04 Recommendation | Give one of three recommendations with its reasons, only when there is an offer | BR-12, BR-13, BR-16 | US-06, US-08 |
| FR-05 Minimum counteroffer | Show the minimum acceptable offer, distinct from the estimated price and current offer | BR-11 | US-07 |
| FR-06 Guided experience | Provide the home page and three-step wizard with progress, validation, back, cancel, recovery, and recalculation | [Inputs and limits](terminology-and-inputs.md#inputs-and-limits), [Session behavior](workflows-and-report.md#session-behavior) | US-02, US-09 to US-12, US-16 to US-18 |
| FR-07 Report | Show summary cards, inputs, breakdowns, charts, target achievement, recommendation, and minimum acceptable offer | BR-14, BR-16 | US-08, US-13, US-17 to US-19 |
| FR-08 Simulator | Evaluate other offers without changing original data, with a reset | BR-17 | US-14, US-18, US-20 |
| FR-09 PDF export | Download the complete report, and any active simulation, generated on the device | [Report and PDF content](workflows-and-report.md#report-and-pdf-content) | US-15, US-16, US-19, US-20 |

## Non-functional requirements

| ID | Requirement | Target |
| --- | --- | --- |
| NFR-01 | Financial accuracy | Rules in [Business rules and formulas](financial-rules.md#business-rules-and-formulas) and all invariants hold across the whole input range |
| NFR-02 | Scalability | Rules do not depend on profession. Each user runs on their own device, so more users add no calculation load. New calculators can be added as modules without changing existing rules |
| NFR-03 | Reliability | No crash, overflow, or division by zero for any input; invalid values never reach a calculation |
| NFR-04 | Security and privacy | No financial value is transmitted or stored outside Session Storage and the user's own PDF |
| NFR-05 | Performance | Results within 100 ms; PDF within 10 seconds on a typical laptop |
| NFR-06 | Usability and accessibility | WCAG 2.2 AA for the app; usable from 360 px wide; Light and Dark themes that follow the [Design System](../engineering/design-system/README.md) |
| NFR-07 | Compatibility | Latest two major versions of Chrome, Edge, Firefox, and Safari; runs locally with no paid account, key, or cloud service |
| NFR-08 | Maintainability | Financial rules exist in one place, separate from the interface |
| NFR-09 | Testability | Rules can be tested without a browser; every criterion traces to a requirement |
