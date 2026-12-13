# T005 — Implement financial calculations and recommendations

**Status:** Planned

## What

All results in RateCraft come from one set of financial rules. They must be exact and proven before any screen shows them.

**Expected outcome:** every rule is available as a tested pure function that gives the documented results to the cent.

**In scope**

- Decimal configuration and the two rounding functions
- Pricing results, existing rate warnings, offer results, and target achievement
- Recommendation with threshold and gap
- Formatting of money, hours, and percentages
- Financial types and input limit constants

**Out of scope**

- Reading and checking typed text: [T006](T006-input-validation.md)
- Sentences and display: [T009](T009-project-and-offer-steps.md) and [T010](T010-financial-report.md)

## Why

An error here would mislead freelancers about real income and would appear on every screen at once. Pure functions allow thousands of cases to be checked quickly (NFR-01).

## How

1. Install Decimal.js. Create its single configuration and rounding functions in `helpers/decimal`, following [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md).
2. Define the types in [Data and calculations](../system-design/data-and-calculations.md). An absent offer or existing rate is explicitly absent. Pricing and offer results are separate.
3. Define every limit in `constants/` from [Inputs and limits](../../PRDs/terminology-and-inputs.md#inputs-and-limits). Nothing else defines a limit.
4. Implement BR-01 to BR-12, BR-14, and BR-15 in `helpers/calculations`, exactly as written in [Financial rules](../../PRDs/financial-rules.md), with one final division. Name each rule beside its code. A zero divisor stops with a clear error.
5. Return offer results from a separate function, so that the simulator can later use it unchanged.
6. Implement BR-13 in `helpers/recommendation` on exact values. Return a named outcome, the threshold used, and the gap in cents, without text for users.
7. Implement `helpers/formatting` from Decimal text, with the US format, true minus sign, "less than $0.01", and no scientific notation.
8. Test every documented example and boundary. Then test INV-01 to INV-11 over many generated inputs across the full limits, with a fixed seed.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Financial rules](../../PRDs/financial-rules.md) | No Change Required | Rules, examples, and invariants are complete |
| [Data and calculations](../system-design/data-and-calculations.md) | No Change Required | Structures and flow are defined |
| [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md) | No Change Required | Precision is defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, ROLE-02, JTBD-01 to JTBD-06
- **Stories and criteria:** AC-07.2, AC-07.6, AC-17.6. Proves the amounts of US-01 to US-07, AC-13.6, and AC-14.1
- **Requirements and rules:** FR-01 to FR-05, NFR-01, NFR-03, NFR-08, NFR-09, BR-01 to BR-16, INV-01 to INV-11
- **Decisions:** BD-01 to BD-10, OQ-01 to OQ-05, DD-03, [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md), [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)
- **Engineering Standards:** [Code quality](../engineering-standards/code-quality.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T002](T002-publish-repository-and-hosting.md): provides the repository, branches, and previews that this task is delivered through

## Acceptance Criteria

- [ ] **1.** Pricing matches every amount in AC-01.1 to AC-01.7, AC-02.2, AC-02.3, AC-03.1 to AC-03.5, AC-03.7, and AC-04.2 to AC-04.5.
- [ ] **2.** Offer results match AC-05.1 to AC-05.3, the amounts in AC-06.1 to AC-06.7, and AC-14.1.
- [ ] **3.** The recommendation matches AC-06.1 to AC-06.7 and AC-06.12, and the gaps match AC-06.9 and AC-07.5.
- [ ] **4.** Target achievement matches all five values in AC-13.6.
- [ ] **5.** With the AC-07.6 inputs, the minimum acceptable offer is $5.00.
- [ ] **6.** The minimum used as an offer gives *Consider accepting*, and $0.01 less does not, when valid (AC-07.2, INV-03).
- [ ] **7.** INV-01 to INV-11 hold for generated inputs that cover both ends of every limit.
- [ ] **8.** Formatting gives $2,463.15, −$20.00, $80,002,000,000.00, and "less than $0.01" for the documented cases (AC-17.6).
- [ ] **9.** All branches and functions in the Decimal, calculation, and recommendation files are covered, and these files import no React, storage, or schema.
- [ ] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | One test for each example, with amounts from the documentation | Unit |
| 2 | One test for each example | Unit |
| 3 | One test for each row, including one cent either side | Unit |
| 4 | One test for each value | Unit |
| 5 | Permanent regression test | Unit |
| 6 | Generated inputs with a fixed seed | Unit |
| 7 | Generated inputs with a fixed seed; formatted values for the display invariants | Unit |
| 8 | Unit tests | Unit |
| 9 | Coverage report and linting | Unit |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
