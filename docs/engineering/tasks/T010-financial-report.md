# T010 — Build the financial report and editing

**Status:** Blocked

## What

After the wizard, freelancers need one place that shows the full result, can be checked in detail, and can be corrected quickly.

**Expected outcome:** after step 3, the user sees a complete offer report or pricing-only report, can edit any step, and returns directly to updated results.

**In scope**

- Report header with creation date, USD, and before-taxes note
- Summary cards, inputs, hourly rate, warnings, and price breakdown
- Three amounts with definitions, earnings breakdown, and recommendation
- Pricing-only form of the report
- Edit and "Update report"

**Out of scope**

- All charts and target achievement: [T011](T011-report-charts.md)
- Start over: [T012](T012-cancel-and-start-over.md)
- Simulator: [T013](T013-negotiation-simulator.md)
- PDF: [T014](T014-pdf-export.md)

## Why

The report turns separate numbers into a decision (US-13) and lets an established freelancer reassess pricing without starting again (US-02).

## How

1. Build `ReportPage`. It reads results once from the hook and passes only the needed values to sections in `components/report/`.
2. Build the sections so that they can be shown without buttons, because the PDF uses them too.
3. Follow [Report and PDF content](../../PRDs/workflows-and-report.md#report-and-pdf-content) and the [key figures](../../PRDs/workflows-and-report.md#key-figures). Reuse the breakdown and recommendation from [T009](T009-project-and-offer-steps.md).
4. Decide between the two report forms from whether offer results exist, never from a zero. The pricing-only report says that no offer was provided and links to adding one.
5. Show estimated price, customer offer, and minimum acceptable offer with the same names, order, and short definitions, and state the missing amount when the offer is below the minimum.
6. Build tables with right-aligned numbers that become labeled rows on small screens.
7. Connect Edit to the matching step. There, "Update report" replaces Continue in step 3 and appears beside it elsewhere. It returns directly if all steps are valid, and otherwise opens the first invalid step.
8. Show the creation date as decided in OQ-29.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Report and PDF content](../../PRDs/workflows-and-report.md#report-and-pdf-content) | Blocked — Requires Clarification or Approval | It requires a creation date, but the stored session contains none (OQ-29) |
| [Key figures](../../PRDs/workflows-and-report.md#key-figures) | Update Required | The documents did not name the summary cards |
| [Validation and state](../system-design/validation-and-state.md) | No Change Required | Edit and update actions are defined |

**Approved changes made:** On 2026-12-13: OQ-26 added to the decisions, and "Key figures" to the workflows document. OQ-29 is recorded as open.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, ROLE-02, JTBD-02 to JTBD-05
- **Stories and criteria:** AC-02.1 to AC-02.4, AC-02.6, AC-05.1 to AC-05.4, AC-07.3, AC-07.5, AC-08.1, AC-08.3, AC-08.5, AC-09.3, AC-13.8. Prepares AC-08.2 and AC-13.1
- **Requirements and rules:** FR-03, FR-06, FR-07, BR-09, BR-16, BR-18, INV-02, INV-13
- **Decisions:** BD-05, UX-03, OQ-07, OQ-26, OQ-29 (open), [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md), [Validation and state](../system-design/validation-and-state.md)
- **Design System:** [Components](../design-system/components.md), [Typography and layout](../design-system/typography-and-layout.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T009](T009-project-and-offer-steps.md): provides all inputs, the breakdown, and the recommendation
- Blocking decision: OQ-29, the creation date of the report.

## Acceptance Criteria

- [ ] **1.** After a valid step 3, the report opens (AC-09.3). A blank offer gives a pricing-only report without an error (AC-08.1).
- [ ] **2.** Offers of $2,500.00, $200.00, and $2,259.25 show the documented commission, net, and effective earnings, and the lines add up exactly (AC-05.1 to AC-05.4).
- [ ] **3.** With an offer of $2,000.00, the three amounts have distinct labels and definitions, and $259.26 more is stated as needed (AC-07.3, AC-07.5).
- [ ] **4.** A pricing-only report says that no offer was provided and contains no zero, placeholder, or estimate for offer results (AC-08.3). Adding $2,500.00 later shows the full evaluation with other inputs kept (AC-08.5).
- [ ] **5.** Editing opens the matching step with its values. "Update report" returns directly, with the amounts and recommendation of AC-02.2 and AC-02.3 (AC-02.1 to AC-02.4).
- [ ] **6.** An invalid edit stays on the step, and no outdated or partial report is shown (AC-02.6).
- [ ] **7.** The report states USD and before taxes (AC-13.8), and shows the date decided in OQ-29.
- [ ] **8.** Both forms meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [ ] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Journey tests | Integration |
| 2 | Read the breakdown for each offer | Component |
| 3 | Text test | Component |
| 4 | Journey test | Integration |
| 5 | Journey tests for both changes | Integration |
| 6 | Interaction test | Integration |
| 7 | Text test with a fixed date | Component |
| 8 | Keyboard, 360 px, 200% text, screen reader, and limit values | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

**Blocking:** **OQ-29:** Which date is shown as the creation date? *Option A, recommended:* the device's current date when the report is shown or exported. Nothing is stored, and the PDF shows its export date, but the date changes if the page is refreshed on another day. *Option B:* the date when the report was first created, stored with the session. It stays the same, but adds a stored value and a rule for edits. The product owner decides.

**Non-blocking:** None.
