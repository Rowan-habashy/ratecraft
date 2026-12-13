# T009 — Build the project and offer steps

**Status:** Completed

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
- Cancel: [T016](T016-full-screen-wizard.md)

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

- [x] **1.** Step 2 shows the documented amounts for AC-03.1 to AC-03.5 and AC-03.7, the expense explanation, and no line for monthly expenses or commission (AC-03.6).
- [x] **2.** Existing rates behave as in AC-04.1 to AC-04.6: meaning, results, both warnings, the boundary at $50.93, unchanged target and minimum, and clearing the rate.
- [x] **3.** The minimum acceptable offer is $2,259.26, stays the same when contingency becomes 0%, and is explained as excluding it (AC-07.1, AC-07.4).
- [x] **4.** Each offer in AC-06.1 to AC-06.7 and AC-06.12 shows its documented recommendation and, for the table, net and effective hourly earnings.
- [x] **5.** Every recommendation states effective hourly earnings, target, gap, and that the freelancer decides, with "$0.01 below" at both boundaries. Repeating it gives the same text (AC-06.8 to AC-06.11).
- [x] **6.** Step 3 uses the hours from step 2 and does not request them (AC-05.5). An offer of 0 gives the documented error (AC-08.6).
- [x] **7.** Progress, Back, live updates, and absent results behave as in AC-09.2 and AC-09.4 to AC-09.6 in every step.
- [x] **8.** Required, message, blocking, and recovery behavior hold for all nine fields (AC-10.12 to AC-10.15).
- [x] **9.** Refreshing a partly completed step 2 with one invalid value restores it with the same error (AC-11.1). A new, unrelated tab shows no session (AC-11.5).
- [x] **10.** Both steps meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, with $80,002,000,000.00 not clipped at 360 px.
- [x] **11.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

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

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW

The owner performed the two open checks on steps 2 and 3. No application code changed.

| Check | Result | Status |
| --- | --- | --- |
| VoiceOver | The owner reported that it passed | Passed, reported by the owner |
| Lighthouse accessibility in Light and Dark | The owner reported that it passed. The scores were not given | Passed, reported by the owner |

### 2026-12-14 — PENDING_VERIFICATION

The four findings of the review on 2026-12-14 were corrected, as the owner asked.

| Finding | Change (in `frontend/src/`) | Evidence |
| --- | --- | --- |
| CR-001 | The rate warning is below the existing rate field. It appears as soon as the rate is entered, before the project is described. `components/wizard/ProjectStep.tsx`, `StepForm.tsx`, `ProjectSummary.tsx` | New test. At 360 px, the warning is visible while typing |
| CR-002 | The order of the buttons in the page follows the width, through the new hook `hooks/useIsWideScreen.ts`. `reading-flow` is removed | New tests for both widths. Tab order checked at 360 px, and the order of the buttons at 700 px |
| CR-003 | New wording: "It does not cover the costs of this project." `components/report/Recommendation.tsx` | New test |
| CR-004 | Long amounts use the Caption size in a very narrow card. `components/report/PriceBreakdown.tsx`, `components/ui/key-amount.tsx`, `helpers/formatting.ts` | At 360 px with 200% text, all amounts are inside their card |

To show the rate warning early, the comparison of BR-15 moved into its own function in `helpers/calculations.ts`, and the results hook uses it too. The rule and all results are unchanged. This corrects the statement in the first entry that no calculation file changed. Both limitations in that entry no longer apply.

Each new test for CR-001, CR-003, and the narrow screen of CR-002 failed before its correction. The expected announcement in one existing test changed, because the rate warning is now read first.

| Check | Result | Status |
| --- | --- | --- |
| `npm run check` | 431 tests, 0 failed | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Tab order in Firefox and Safari themselves | Not repeated there. The order no longer depends on a browser feature | Not Executed |
| VoiceOver, and Lighthouse or axe scan | Need the owner | Not Executed |

### 2026-12-13 — PENDING_VERIFICATION

**Started from:** branch `feat/T009-project-and-offer-steps` from `85425fe`. The owner asked to skip grooming for this task.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `components/wizard/StepForm.tsx`, `StepResults.tsx`, `MissingInputs.tsx` | Created | Fields, actions, results area, and hint, shared by the three steps |
| `components/wizard/GoalsStep.tsx`, `RateSummary.tsx` | Modified | Use the shared parts. Step 1 behaves as before |
| `components/wizard/ProjectStep.tsx`, `ProjectSummary.tsx`, `OfferStep.tsx` | Created | Steps 2 and 3 |
| `components/report/PriceBreakdown.tsx`, `Recommendation.tsx` | Created | Parts that the report reuses |
| `components/ui/message.tsx` | Modified | A message that follows from typing can leave its announcement to the results |
| `components/ui/key-amount.tsx` | Modified | Long amounts use a smaller size in a narrow card |
| `constants/recommendation-titles.ts` | Created | Names of the three recommendations |
| `pages/WizardPage.tsx`, `pages/ReportPage.tsx`, `App.tsx` | Modified, created | The steps, and a temporary report page that T010 replaces |
| `tests/components/project-step.test.tsx`, `offer-step.test.tsx`, `wizard-fields.test.tsx`, `tests/setup/open-step.ts` | Created | 44 tests and their setup |

**Approved deviations:** None. No calculation, validation, or session file changed, and no dependency was added.

**Choice left to the implementer:** on small screens, Continue is above Back. The Tab key follows this order where the browser supports the CSS property `reading-flow`.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 to 3 | `project-step.test.tsx`, with the documented amounts | Passed |
| 4, 5 | `offer-step.test.tsx`, one test for each row | Passed |
| 6 | `offer-step.test.tsx` | Passed |
| 7, 8 | `wizard-fields.test.tsx`, for all nine fields, and the step tests | Passed |
| 9 | `project-step.test.tsx`. In the browser, a second tab opened the home page without a session | Passed |
| 10 | See the manual checks. Screen reader and scan are missing | Not Executed |
| 11 | Confirmed at finalization | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 427 tests, 0 failed |
| `npm audit` | 0 vulnerabilities |

**Further check, outside the project:** twelve deliberate mistakes in a temporary copy. The tests caught each one.

**Manual checks,** in the built-in browser on 2026-12-13

| Check | Result | Status |
| --- | --- | --- |
| Step 2 at 800 px Light, step 3 at 360 px Dark and 640 px Light | Correct order, no sideways scrolling | Passed |
| $80,002,000,000.00 at 360 px | Complete, inside its card | Passed |
| Keyboard at 640 px and 360 px | Tab order equals the visible order. Continue moves focus to the next title | Passed |
| 360 px with 200% text | No sideways scrolling. See the first limitation | Passed, with a limitation |
| Screen reader, and Lighthouse or axe scan | Need the owner | Not Executed |

**Limitations**

- At 360 px with 200% text, amounts above about ten billion dollars extend up to 20 px past the edge of their card. They stay readable and on the screen.
- In a browser without `reading-flow`, the Tab key reaches Back before Continue on small screens, although Continue is shown first. Wide screens are not affected.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** the checks that were missing in the entry below. The code is the code of that re-review.

**Acceptance criteria:** 7 and 10 passed, with the owner's report on VoiceOver and Lighthouse. 1 to 6, 8, and 9 passed before. 11 is confirmed at finalization.

**Approval checklist:** A1 to A16 passed. CR-001 to CR-004 are resolved.

**Remaining risks and limitations:** The same session wrote and reviewed the code. The Tab order was not repeated in Firefox.

**Next action:** `finalize-task`.

### 2026-12-14 — PENDING_VERIFICATION

**Scope:** re-review of the four corrections, uncommitted on `85425fe`. The same session wrote the code. No new finding.

**Earlier findings**

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | `ProjectStep.tsx` places the warning below the rate field. Regression test. Seen at 360 px when the fix was made |
| CR-002 | Resolved | `StepForm.tsx` orders the elements by width, at the same 40rem as the styles. Regression test for both widths. `reading-flow` is gone |
| CR-003 | Resolved | `Recommendation.tsx` mentions no commission. Regression test |
| CR-004 | Resolved | Measured when the fix was made: all amounts inside their card at 360 px with 200% text |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm run check` | 431 tests, 0 failed; build succeeded | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Five deliberate mistakes in the corrections, in a temporary copy | The tests caught each one | Passed |
| VoiceOver, and Lighthouse or axe scan, on steps 2 and 3 | No result from the owner yet | Not Executed |

**Acceptance criteria:** 1 to 6, 8, and 9 passed. 7 and 10 wait only for the owner's checks. 11 is confirmed at finalization.

**Approval checklist:** A1, A3 to A8, A11 to A13, A15, and A16 passed. A2, A9, A10, and A14 are incomplete until the owner's checks are done.

**Next action:** The owner performs the VoiceOver and Lighthouse checks. If they pass, the task can be approved and finalized without another code review, as long as the code does not change.

### 2026-12-14 — CHANGES_REQUESTED

**Scope:** first review, of uncommitted changes on `feat/T009-project-and-offer-steps`, compared with `85425fe`. The same session wrote the code, so this review is not fully independent. Grooming was skipped at the owner's request.

**Files reviewed:** every file in the Implementation Record, and the session reducer, results hook, formatting helpers, and shared components that they use.

**Findings**

#### CR-001 — The rate warning is out of sight while the rate is typed

- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `frontend/src/components/wizard/ProjectSummary.tsx`, the first `Message`
- **Problem and evidence:** The warning about a low existing rate appears below all four fields. At 360 × 800 px it starts 588 px below the rate field, outside the window.
- **Expected / actual:** Near the existing rate field / three fields later, at the top of the results
- **Impact:** A freelancer on a phone can enter a rate below the minimum and see no reaction. They find the warning only after scrolling, and it can look like a problem with the project.
- **Source:** Step 4 of this task; [Components](../design-system/components.md#components), Message: "Appears in place, near its cause"
- **Recommended fix:** Show the rate warning directly below the existing rate field. Keep the price warning beside the price.
- **Verify by:** A component test that the warning comes before the project hours field, and a check at 360 px.

#### CR-002 — The Tab key does not follow the visible order in Firefox and Safari

- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Accessibility · **Status:** Open
- **Location:** `frontend/src/components/wizard/StepForm.tsx`, the row of actions
- **Problem and evidence:** In narrow windows, Continue is shown above Back, but Back comes first in the page. Only the CSS property `reading-flow` corrects the Tab order. Firefox 150 and the Safari engine of macOS 26.3.1 do not support it. With the property turned off, Tab reached Back first.
- **Expected / actual:** The order that is visible / the opposite order in two of the four supported browsers
- **Impact:** Keyboard users of a narrow or strongly enlarged window move to Back first, and pressing Enter there leaves the step.
- **Source:** [Accessibility](../design-system/accessibility-and-review.md#accessibility-and-keyboard): "Everything works by keyboard, in visual order"; NFR-07
- **Recommended fix:** Let the order in the page itself follow the width, without a special property. Continue must stay first on small screens, as [Typography and layout](../design-system/typography-and-layout.md) requires. Another order would need approval of a design change.
- **Verify by:** Tab through step 2 at 360 px in Firefox or Safari.

#### CR-003 — The reason for rejecting mentions a commission that does not exist

- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Function · **Status:** Open
- **Location:** `frontend/src/components/report/Recommendation.tsx`, `describeGap`
- **Problem and evidence:** The sentence "It does not cover the commission and your project expenses" is fixed, so it also appears with a commission of 0%. The amounts are correct.
- **Impact:** Slightly confusing for someone who pays no commission.
- **Recommended fix:** Use wording that is true in both cases.
- **Verify by:** A test with 0% commission and an offer below break-even.

#### CR-004 — Very large amounts leave their card at 200% text

- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `frontend/src/components/report/PriceBreakdown.tsx`, `frontend/src/components/ui/key-amount.tsx`
- **Problem and evidence:** At 360 px with 200% text, $80,002,000,000.00 extends 20 px past the edge of its card, as the Implementation Record says. It stays complete and readable.
- **Impact:** Appearance only, and only with the largest amounts, a small screen, and very large text together.
- **Recommended fix:** One more, smaller size for this case, or accept it.

**Acceptance criteria**

| Criterion | Expected | Method and evidence | Status |
| --- | --- | --- | --- |
| 1 (AC-03.1 to .7) | Documented amounts | Independent calculation, `project-step.test.tsx` | Passed |
| 2 (AC-04.1 to .6) | Results, warnings, boundary | Independent calculation, tests. The place of the warning is CR-001 | Passed |
| 3 (AC-07.1, .4) | $2,259.26 | Independent calculation, test | Passed |
| 4 (AC-06.1 to .7, .12) | Documented table | Independent calculation, one test for each row | Passed |
| 5 (AC-06.8 to .11) | Reasons, "$0.01 below" | `offer-step.test.tsx` | Passed |
| 6 (AC-05.5, AC-08.6) | Hours reused, error for 0 | `offer-step.test.tsx` | Passed |
| 7 (AC-09.2, .4 to .6) | Progress, Back, live results | Tests. Screen reader check is missing | Not Executed |
| 8 (AC-10.12 to .15) | All nine fields | `wizard-fields.test.tsx` | Passed |
| 9 (AC-11.1, .5) | Recovery, new tab | Test. The two tabs are copied from the Implementation Record | Passed |
| 10 | Interface checklist | CR-001 and CR-002 | Failed |
| 11 | Definition of Done | Confirmed at finalization | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm run check` | 427 tests, 0 failed; build succeeded | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Exact fractions in Python, from the financial rules | All documented amounts, warnings, gaps, and recommendations agree | Passed |
| A case that is not in the documents, in the browser: rate $41.99, 17.75 hours, 12.5% commission, offer $901.10 | Price $1,182.18, minimum $1,249.30, net $455.13, hourly $25.64, $348.20 below the minimum. Equal to the calculation | Passed |
| Step 2 at 360 px, Light | CR-001 | Failed |
| Tab order at 360 px without `reading-flow` | CR-002 | Failed |
| VoiceOver, and Lighthouse or axe scan | Need the owner | Not Executed |

**Approval checklist:** A1, A3 to A8, A11 to A13, and A15 passed. A2, A9, A10, and A16 failed (CR-001, CR-002). A14 is incomplete: the screen reader and scan are missing.

**Approved deviations:** Grooming was skipped, as the owner asked when requesting T009.

**Remaining risks and limitations:** Twelve deliberate mistakes were tested during implementation and not repeated here.

**Next action:** `implement-task` corrects CR-001 and CR-002. The owner then performs the VoiceOver and Lighthouse checks on the corrected version, and the task is reviewed again.

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#17](https://github.com/Rowan-habashy/ratecraft/pull/17), merged by the owner as `23f9f0a`
**Preview:** <https://ratecraft-git-feat-t009-project-6caf6e-rowans-projects-7a8d847a.vercel.app>, commit `8c08125`: all three steps with the reference example, both warnings, an offer one cent below the minimum, refresh, the temporary report page, and 360 px correct
**Production:** <https://ratecraft-one.vercel.app>, deployment of `23f9f0a` succeeded. It serves the same files as the reviewed build. At 360 px: the early rate warning, the documented price of $2,463.15, an offer of $2,000.00 with its recommendation, and the report page correct; no console errors
**Definition of Done:** all checks passed
**Story status:** US-03, US-04, US-06, and US-10 changed to Implemented: all their criteria are verified and in production, those of US-10 together with [T006](T006-input-validation.md). US-05, US-07, US-08, US-09, and US-11 need later tasks
**Follow-ups:** [T010](T010-financial-report.md) replaces the temporary report page

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the review.

**Acceptance criteria:** 1 to 10 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 11 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 431 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage.

**Documentation updated:** the task index.

**Branch:** `feat/T009-project-and-offer-steps`

**Approved deviations:** Grooming was skipped, as the owner asked.

**Still to verify:** pull request checks, preview, merge, and production
