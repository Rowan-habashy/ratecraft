# T010 — Build the financial report and editing

**Status:** Completed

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

1. Replace the temporary `ReportPage`. The new page reads results once from `useFinancialResults` and passes only the needed values to sections in `components/report/`.
2. Show the sections in the order of [Report and PDF content](../../PRDs/workflows-and-report.md#report-and-pdf-content). They must also work without buttons, because the PDF uses them too.
3. Show the summary cards from the [key figures](../../PRDs/workflows-and-report.md#key-figures): four with an offer, three without.
4. Reuse `PriceBreakdown` and `Recommendation`. Move the messages for a low rate and a low price out of the wizard step into `components/report/`, so that the wizard and report share one wording. They behave in the wizard as before.
5. Decide between the two report forms from whether offer results exist, never from a zero. The pricing-only report says that no offer was provided and offers "Add an offer", which opens step 3.
6. Show the estimated price, customer offer, and minimum acceptable offer with the same names, order, and short definitions. When the offer is below the minimum, state how much more is needed, also when the recommendation compares the offer with break-even. A small function in `helpers/calculations.ts` subtracts the amounts; components contain no formula.
7. Show the earnings breakdown from the offer, less commission and project expenses, to net and effective hourly earnings, with the results of the helper.
8. Build tables with right-aligned numbers that become labeled rows on small screens.
9. Show the inputs grouped by step, with "Edit goals", "Edit project", and "Edit offer". Each opens its step through the existing action of the reducer.
10. Extend `StepForm` for a step opened from the report: "Update report" is the main action and answers the Enter key (OQ-34). In steps 1 and 2, Continue becomes a secondary button beside it. In step 3 it replaces Continue. The order of the elements follows the visible order at every width, as it does today. With errors, it behaves like Continue: all errors appear, and focus moves to the first one.
11. Show the current date of the device, in US form such as "December 14, 2026" (OQ-29). The page reads it once when it opens and passes it to the header as a value, so that the PDF can pass the export date. Nothing is stored.

The reducer, session, validation, and existing calculations do not change.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-29 was open, and the main action while editing was not defined (OQ-34) |
| [Workflows and report](../../PRDs/workflows-and-report.md) | Update Required | Meaning of the creation date, and the main action while editing |
| [Components](../design-system/components.md#patterns) | Update Required | "One Primary per view" did not say which action it is while editing |
| [Validation and state](../system-design/validation-and-state.md), [Report and simulator](../system-design/report-and-simulator.md) | No Change Required | Actions and both report forms are defined, and no date is stored |
| [Financial rules](../../PRDs/financial-rules.md) | No Change Required | Every amount is defined |
| Technical Decision Records, Engineering Standards | No Change Required | No new technology, storage, or rule |

**Approved changes made:** On 2026-12-13: OQ-26 and "Key figures". On 2026-12-14: OQ-29 decided and OQ-34 added, in all three documents marked above and in the Design System's list of approvals.

**Source revision:** `0140e06`, which contains the completion record of T009, and the changes above.

## References

- **Roles and jobs:** ROLE-01, ROLE-02, JTBD-02 to JTBD-05
- **Stories and criteria:** US-02, US-05; AC-02.1 to AC-02.4, AC-02.6, AC-05.1 to AC-05.4, AC-07.3, AC-07.5, AC-08.1, AC-08.3, AC-08.5, AC-09.3, AC-13.8. Prepares AC-08.2 and AC-13.1
- **Requirements and rules:** FR-03, FR-06, FR-07, BR-08 to BR-11, BR-15, BR-16, BR-18, INV-02, INV-13
- **Decisions:** BD-05, UX-03, OQ-07, OQ-26, OQ-29, OQ-34, [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md), [Validation and state](../system-design/validation-and-state.md)
- **Design System:** [Components](../design-system/components.md), [Typography and layout](../design-system/typography-and-layout.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T009](T009-project-and-offer-steps.md): provides all inputs, the breakdown, the recommendation, and the shared step form. Completed; its completion record is in an open pull request

## Acceptance Criteria

- [x] **1.** After a valid step 3, the report opens (AC-09.3). A blank offer gives a pricing-only report without an error (AC-08.1).
- [x] **2.** Offers of $2,500.00, $200.00, and $2,259.25 show the documented commission, net, and effective earnings, and the lines add up exactly (AC-05.1 to AC-05.4).
- [x] **3.** With an offer of $2,000.00, the three amounts have distinct labels and definitions, and $259.26 more is stated as needed (AC-07.3, AC-07.5). With an offer of $200.00, the report states that $2,059.26 more is needed, derived from BR-11. With $2,259.26, it states no missing amount.
- [x] **4.** A pricing-only report says that no offer was provided and contains no zero, placeholder, or estimate for offer results (AC-08.3). Adding $2,500.00 later shows the full evaluation with other inputs kept (AC-08.5).
- [x] **5.** Editing opens the matching step with its values. "Update report" returns directly, with the amounts and recommendation of AC-02.2 and AC-02.3 (AC-02.1 to AC-02.4). It is the main action and answers the Enter key (OQ-34).
- [x] **6.** An invalid edit stays on the step, the error is shown, and no outdated or partial report appears (AC-02.6).
- [x] **7.** The report states USD and before taxes (AC-13.8), and shows the current date of the device. No date is stored (OQ-29).
- [x] **8.** Both forms, and steps opened from the report, meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, with amounts in the billions not clipped at 360 px.
- [x] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Journey tests | Integration |
| 2 | Read the breakdown for each offer | Component |
| 3 | Text tests for the three offers; unit test of the missing amount | Unit, Component |
| 4 | Journey test | Integration |
| 5 | Journey tests for both changes; button order and Enter at both widths | Integration |
| 6 | Interaction test | Integration |
| 7 | Text test with a fixed date; stored session without a date | Component |
| 8 | Keyboard, 360 px, 200% text, screen reader, and limit values | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW (corrections)

The three findings of the review on 2026-12-14 were corrected, as the owner asked. No calculation changed.

| Finding | Change (in `frontend/src/`) | Evidence |
| --- | --- | --- |
| CR-001 | Each amount in the recommendation stays on one line, and a long amount uses the Caption size in a very narrow card. `components/report/Recommendation.tsx` | At 360 px with 200% text, all four amounts of the largest inputs take one line inside the card, and the page does not scroll sideways |
| CR-002 | A step opened from the report shows its errors from the start, if it already has any. `components/wizard/StepForm.tsx` | New test, which failed before the change. Also checked in the browser |
| CR-003 | The text has the approved text width. `components/report/Recommendation.tsx` | At 1280 px, the longest line went from 100 to 92 characters |

The first version of the correction for CR-002 showed errors on the first keystroke, which the rules do not allow. A second new test failed on it and passes now.

In `offer-step.test.tsx`, two tests now compare whole paragraphs, because each amount is an element of its own. The expected sentences did not change.

| Check | Result | Status |
| --- | --- | --- |
| `npm run check` | 467 tests, 0 failed | Passed |
| `npm audit` | 0 vulnerabilities. No dependency changed | Passed |

The limitation about broken amounts in the first entry no longer applies.

### 2026-12-14 — READY_FOR_REVIEW

The owner performed the two open checks. No application code changed.

| Check | Result | Status |
| --- | --- | --- |
| VoiceOver | The owner reported that it passed | Passed, reported by the owner |
| Lighthouse accessibility in Light and Dark | The owner reported that it passed. The scores were not given | Passed, reported by the owner |

### 2026-12-14 — PENDING_VERIFICATION

**Started from:** branch `feat/T010-financial-report` at `8162ef2`, with the approved planning changes not yet committed. `npm run check` passed with 431 tests. The task was Planned; the owner asked to start without grooming.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `pages/ReportPage.tsx` | Modified | The complete report replaces the temporary page |
| `components/report/ReportHeader.tsx`, `ReportSection.tsx`, `ReportInputs.tsx`, `SummaryCards.tsx`, `RateBreakdown.tsx`, `OfferComparison.tsx`, `EarningsBreakdown.tsx` | Created | The sections. Without a callback, the inputs have no buttons, as the PDF needs |
| `components/report/Breakdown.tsx`, `PriceBreakdown.tsx` | Created, modified | Labeled rows with amounts on the right, now shared by all breakdowns |
| `components/report/LowRateWarning.tsx`, `LowPriceWarning.tsx`, `constants/warning-titles.ts` | Created | The two warnings, shared by the wizard and the report |
| `constants/input-labels.ts` | Created | The same input names in the wizard and the report |
| `components/wizard/StepForm.tsx`, `pages/WizardPage.tsx` | Modified | "Update report" in steps opened from the report |
| `components/wizard/GoalsStep.tsx`, `ProjectStep.tsx`, `ProjectSummary.tsx`, `OfferStep.tsx` | Modified | Use the shared labels and warnings. Behavior is unchanged |
| `helpers/calculations.ts`, `helpers/formatting.ts`, `hooks/useFinancialResults.ts`, `types/financial.ts` | Modified | The missing amount, and the date. Existing calculations are unchanged |
| `components/ui/key-amount.tsx`, `components/report/Recommendation.tsx` | Modified | Sizes for four cards in a row, and for very large text |
| `tests/components/report.test.tsx` | Created | Journeys and contents of the report |
| `tests/unit/calculations.test.ts`, `formatting.test.ts`, `tests/components/offer-step.test.tsx` | Modified | Missing amount and date. The test of the temporary page is removed, because the page no longer exists |

**Decisions applied:** OQ-26, OQ-29, OQ-34, BR-11, BR-16, TDR-03

**Approved deviations:** None, except that grooming was skipped. No dependency was added.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 to 7 | `report.test.tsx`, with documented amounts. The missing amount also has a unit test | Passed |
| 8 | See the manual checks. Screen reader and scan are missing | Not Executed |
| 9 | Confirmed at finalization | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | 465 tests, 0 failed. Formatting, linting, types, coverage limits, and build passed |
| `npm audit` | 0 vulnerabilities |
| 11 deliberate mistakes in a temporary copy | Each was caught by at least one test |

**Manual checks** (built-in browser, which uses the Chrome engine, 2026-12-14)

| Check | Result |
| --- | --- |
| Offer report at 360 and 1280 px in Light, and 360 and 1024 px in Dark | Correct layout, nothing scrolls sideways. At 640 px, only the width was measured |
| Largest amounts, such as $80,002,000,000.00, at 360, 640, and 1024 px | Not clipped |
| 360 px with 200% text and the largest amounts | Nothing scrolls sideways, and nothing is clipped |
| Keyboard: edit, invalid value, correction, Enter | Opens the step, stays on the invalid field, and returns to the updated report with the title focused |
| Pricing-only report, and "Add an offer" | Opens step 3 with "Update report" |

**Self-review:** three problems were found in the browser and fixed. Summary amounts became too small at 1024 px; the recommendation made the page scroll sideways with very large text and amounts; and short input values moved below their label.

**Not executed:** VoiceOver, and the Lighthouse accessibility scan in both themes, which need the owner. Other browsers are checked in T015.

**Limitation:** inside the sentences of the recommendation, an amount in the tens of billions breaks across two lines at 360 px with 200% text. No smaller size in use would keep it readable, and the alternative is a page that scrolls sideways.

**Handoff checklist:** H1 to H7, H10, H11, and H12 passed. H8 and H9 are not complete because of the two checks above.

**For the reviewer:** start with `ReportPage.tsx`, then `StepForm.tsx`, which all three steps share.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** re-review of the corrections to `Recommendation.tsx`, `StepForm.tsx`, and their tests, not yet committed, based on `8162ef2`. The same session implemented the task, so this review is not independent.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | Lines of each amount counted in the browser at 360 px with 200% text: one line each, at most 242 px wide, inside the card |
| CR-002 | Resolved | The steps of the finding in the browser mark the empty field. While typing, no error appears. Two tests cover both behaviors |
| CR-003 | Open, Low, not blocking | The approved text width is applied, but it holds about 90 characters, not 70, because it is measured in wide digits. This concerns a token of the whole application, not only this task |

**Acceptance criteria:** 6 and 8 are now Passed. 1 to 5 and 7 stay Passed: the corrections do not affect their results, and all tests ran again. 9 is confirmed at finalization.

**Independent verification:** `npm run check` passed with 467 tests, and `npm audit` found 0 vulnerabilities. Wording, amounts, and decisions of the recommendation are unchanged in the tests.

**Reused evidence:** VoiceOver and Lighthouse were reported by the owner before the corrections and were not repeated. The corrections use only patterns that those checks already covered: an amount inside a sentence, and an error linked to its field.

**Approval checklist:** A1 to A16 passed. A10 relies on the reused evidence above.

**Remaining risks and limitations:** CR-003. Other browsers are checked in T015.

**Next action:** `finalize-task`

### 2026-12-14 — CHANGES_REQUESTED

**Scope:** first review of the uncommitted changes on `feat/T010-financial-report`, based on `8162ef2`. The same session implemented the task, so this review is not independent. Expected results were taken from the documentation, and amounts were calculated outside the project.

**Files reviewed:** all files in the Implementation Record, the session reducer, `text-field.tsx`, `App.tsx`, and the planning changes in the documentation. No dependency changed, and nothing outside the scope was found.

#### CR-001 — The recommendation breaks large amounts across two lines

- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Design consistency, accessibility · **Status:** Open
- **Location:** `frontend/src/components/report/Recommendation.tsx:52`
- **Problem and evidence:** At 360 px with 200% text and the largest inputs, `$39,902,000,000.00` and `$40,002,000,000.00` each take two lines, because the text may break anywhere.
- **Expected / actual:** A number stays on one line and uses the next smaller text token if needed / it breaks.
- **Impact:** A broken amount is easy to misread. It needs very large text, a small screen, and amounts in the billions, so few users are affected.
- **Source:** [Financial numbers](../design-system/typography-and-layout.md#financial-numbers); criterion 8 through the interface checklist
- **Correction to the Implementation Record:** its limitation says that no smaller size solves this. Measured now, both amounts fit on one line in the Caption size: 228 of 230 px. No exception was approved.
- **Recommended fix:** Keep amounts on one line, and use the Caption size for long amounts in a very narrow card, as the other cards do.
- **Verify by:** Counting the lines of each amount in the browser at 360 px with 200% text.

#### CR-002 — A required field that was emptied is not marked when "Update report" returns to its step

- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Acceptance criteria · **Status:** Open
- **Location:** `frontend/src/components/wizard/StepForm.tsx`, initial value of `isSubmitted`
- **Problem and evidence:** Choose "Edit project", empty Project hours, select Back, and then "Update report". Step 2 opens, as documented, but no field is marked as invalid. Only the hint below the last field names the missing value. Invalid text in the field is marked; an empty field is not.
- **Expected / actual:** The error is shown / no error is shown.
- **Impact:** The user asked for the report, lands on another step, and does not see why.
- **Source:** AC-02.6; [Validation and state](../system-design/validation-and-state.md)
- **Recommended fix:** In a step opened from the report, show all errors from the start. The report had only valid values, so any error there comes from the edit.
- **Verify by:** A journey test with the steps above.

#### CR-003 — A sentence of the recommendation is too long on wide screens

- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `frontend/src/components/report/Recommendation.tsx`
- **Problem and evidence:** At 1280 px, the reason for rejecting is one line of 100 characters. The Design System allows about 70.
- **Recommended fix:** Limit the text to the existing text width.
- **Verify by:** Measuring the line in the browser at 1280 px.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 to 5 | Independent calculation, tests that fail for deliberate mistakes, and the browser | Passed |
| 6 | Correct on the edited step. Incomplete after Back (CR-002) | Failed |
| 7 | Text and date in the browser; the stored session has no date field | Passed |
| 8 | Amounts break at 200% text (CR-001). VoiceOver and Lighthouse passed, reported by the owner | Failed |
| 9 | Confirmed at finalization | Not Executed |

**Independent verification**

| Check | Result | Status |
| --- | --- | --- |
| Exact calculation from BR-01 to BR-13 in a separate script, for 12 sets of inputs | All documented amounts match | Passed |
| A set that no test uses: income 4,321.09, expenses 87.65, 97.5 hours, 12.5% commission, rate 61.37, 33.25 project hours, offer 1,234.56 | Every amount on the report page matches the script | Passed |
| `npm run check` | 465 tests, 0 failed | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Browser at 360 px in Light and 1280 px in Dark | No console errors. Findings above | Failed |

**Approval checklist:** A2, A9, A10, and A16 failed because of CR-001 and CR-002, and A12 because no test covers CR-002. A1, A3 to A8, A11, and A13 to A15 passed. A8: no optimization was added. A15: the owner approved skipping the grooming.

**Next action:** `implement-task` corrects the findings, and then a re-review.

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#19](https://github.com/Rowan-habashy/ratecraft/pull/19), merged by the owner as `ceb71f3`
**Preview:** <https://ratecraft-git-feat-t010-financi-c89e93-rowans-projects-7a8d847a.vercel.app>, commit `c6cd64d`: pricing-only report, offers of $2,000.00 and $2,500.00, editing the income, an emptied field, refresh, 360 px in Dark, and 1280 px in Light correct; no console errors
**Production:** <https://ratecraft-one.vercel.app>, deployment of `ceb71f3` succeeded. It serves the same files as the reviewed build. At 360 px in Light: pricing-only report, an added offer of $2,000.00 with its recommendation and missing $259.26, and the documented amounts after changing the income correct; no console errors
**Definition of Done:** all checks passed
**Story status:** US-05, US-07, and US-09 changed to Implemented: all their criteria are verified and in production, together with [T005](T005-financial-calculations.md), [T008](T008-home-page-and-wizard-start.md), and [T009](T009-project-and-offer-steps.md). US-02, US-08, and US-13 need later tasks
**Follow-ups:** [T011](T011-report-charts.md) adds the charts. CR-003 stays open as a Low finding

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the review.

**Acceptance criteria:** 1 to 8 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 9 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 467 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage. DOD-06: VoiceOver and Lighthouse were done before the corrections, as explained in the review.

**Documentation updated:** decisions, workflows, Design System, and T014 during planning; the task index.

**Related stories:** US-02 (.1 to .4, .6), US-05 (.1 to .4), US-07 (.3, .5), US-08 (.1, .3, .5), US-09 (.3), US-13 (.8)

**Branch:** `feat/T010-financial-report`

**Approved deviations:** Grooming was skipped, as the owner asked.

**Approved limitations:** None. CR-003 stays open as a Low finding, which does not block.

**Still to verify:** pull request checks, preview, merge, and production
