# T009 — Build the project and offer steps

**Status:** Planned

## What

After the hourly rate, freelancers need a project price they can justify and a clear answer about an offer.

**Expected outcome:** steps 2 and 3 show a price breakdown, the minimum acceptable offer, and an explained recommendation while the user types.

**In scope**

- Step 2 with existing rate, project hours, contingency, project expenses, and their results
- Step 3 with the optional offer and its results
- Existing rate warnings
- Price breakdown and recommendation components, reused by the report
- Back and forward between all steps

**Out of scope**

- The report that opens after step 3: [T010](T010-financial-report.md)
- Cancel: [T012](T012-cancel-and-start-over.md)

## Why

This delivers the main decisions of the product: what to quote, and whether an offer is acceptable (JTBD-03 to JTBD-05). Reasons matter as much as the result, especially for beginners.

## How

1. Build step 2 with its four inputs, and describe the existing rate as what customers pay before commission.
2. Build the price breakdown from the results: labor, contingency, expense recovery, and total. Explain why recovery is more than the expenses. Monthly expenses and commission are not lines.
3. Show the minimum acceptable offer with its definition, and say that it excludes contingency.
4. Show rate and price warnings as Warning messages near their cause. They never block.
5. Build step 3 with one optional field. Project hours are used from step 2 and not requested again.
6. Build the recommendation component: icon, title, effective hourly earnings, target, exact gap to the threshold, and the note that the freelancer decides. It writes sentences from the facts returned by the helper, and contains no rule.
7. Place the breakdown and recommendation in `components/report/`, because the report and PDF use them too.
8. Follow the [key figures](../../PRDs/workflows-and-report.md#key-figures). Without a valid offer, step 3 shows no earnings or recommendation.
9. Complete Back and Continue. Values are kept, including unfinished ones. Until [T010](T010-financial-report.md) is built, Continue in step 3 opens a report page that contains only its title and a way back to the steps.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Key figures](../../PRDs/workflows-and-report.md#key-figures) | Update Required | The documents did not say which figures appear in steps 2 and 3 |
| [Financial rules](../../PRDs/financial-rules.md) | No Change Required | Rules and explanations are defined |
| [Components](../design-system/components.md) | No Change Required | Warning and recommendation patterns are defined |

**Approved changes made:** On 2026-12-13: OQ-26 added to the decisions, and "Key figures" to the workflows document.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, ROLE-02, JTBD-02 to JTBD-05
- **Stories and criteria:** US-03, US-04, US-06; AC-05.5, AC-07.1, AC-07.4, AC-08.6, AC-09.2, AC-09.4 to AC-09.6, AC-10.12 to AC-10.15, AC-11.1, AC-11.5
- **Requirements and rules:** FR-02 to FR-06, BR-03 to BR-13, BR-15, BR-16, INV-07, INV-13
- **Decisions:** BD-03 to BD-08, BD-10, OQ-02, OQ-05, OQ-26, [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md), [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)
- **Design System:** [Components](../design-system/components.md), [Typography and layout](../design-system/typography-and-layout.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T008](T008-home-page-and-wizard-start.md): provides the wizard frame, field, and patterns

## Acceptance Criteria

- [ ] **1.** Step 2 shows the documented amounts for AC-03.1 to AC-03.5 and AC-03.7, the expense explanation, and no line for monthly expenses or commission (AC-03.6).
- [ ] **2.** Existing rates behave as in AC-04.1 to AC-04.6: meaning, results, both warnings, the boundary at $50.93, unchanged target and minimum, and clearing the rate.
- [ ] **3.** The minimum acceptable offer is $2,259.26, stays the same when contingency becomes 0%, and is explained as excluding it (AC-07.1, AC-07.4).
- [ ] **4.** Each offer in AC-06.1 to AC-06.7 and AC-06.12 shows its documented recommendation and, for the table, net and effective hourly earnings.
- [ ] **5.** Every recommendation states effective hourly earnings, target, gap, and that the freelancer decides, with "$0.01 below" at both boundaries. Repeating it gives the same text (AC-06.8 to AC-06.11).
- [ ] **6.** Step 3 uses the hours from step 2 and does not request them (AC-05.5). An offer of 0 gives the documented error (AC-08.6).
- [ ] **7.** Progress, Back, live updates, and absent results behave as in AC-09.2 and AC-09.4 to AC-09.6 in every step.
- [ ] **8.** Required, message, blocking, and recovery behavior hold for all nine fields (AC-10.12 to AC-10.15).
- [ ] **9.** Refreshing a partly completed step 2 with one invalid value restores it with the same error (AC-11.1). A new, unrelated tab shows no session (AC-11.5).
- [ ] **10.** Both steps meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, with $80,002,000,000.00 not clipped at 360 px.
- [ ] **11.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Type the values and read the breakdown | Component |
| 2 | Interaction tests; $50.92 and $50.93 | Component |
| 3 | Interaction test | Component |
| 4 | One test for each row | Component |
| 5 | Text tests | Component |
| 6 | Interaction test | Component |
| 7 | Interaction tests and screen reader check | Component, Manual |
| 8 | Tests for every field | Component |
| 9 | Integration test; manual check with two tabs | Integration, Manual |
| 10 | Keyboard, 360 px, 200% text, and screen reader | Manual |
| 11 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
