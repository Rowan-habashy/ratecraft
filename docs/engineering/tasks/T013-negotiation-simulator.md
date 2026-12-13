# T013 — Build the negotiation simulator

**Status:** Completed

## What

During a negotiation, freelancers want to know the outcome of other amounts before they reply.

**Expected outcome:** on the report, the user can try any offer and compare it with the original, which never changes.

**In scope**

- Simulated offer field, results, recommendation, and reset
- Comparison with the original when there is one
- Simulation in a pricing-only report

**Out of scope**

- Simulating hours or expenses: not approved (OQ-06)
- Saving several simulations: not required
- The simulation in the PDF: [T014](T014-pdf-export.md)

## Why

It lets a freelancer negotiate from known consequences (JTBD-05, JTBD-06). Clear separation prevents a hypothetical result from being mistaken for the real one.

## How

1. Build the simulator in `components/simulator/` with the existing text field, offer schema, and messages.
2. Show the original offer at the start, or an empty field without one. Distinguish an untouched field from one that the user emptied ([T007](T007-session-state-and-recovery.md)).
3. Send each change as the documented action, and read simulated results from the results hook. The component calculates nothing and does not decide whether a simulation is active.
4. Reuse the earnings and recommendation components. Mark simulated results with the tint, dashed edge, and "Simulated" badge, beside the original.
5. Without an original offer, show hypothetical results without a comparison, and leave the report pricing-only.
6. Return to the original offer, or to empty, on Reset. Keep original results visible when the simulated value is invalid.
7. Build the simulated section so that the PDF can show it without its controls.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Report and simulator](../system-design/report-and-simulator.md) | No Change Required | Simulator behavior is defined |
| [Components](../design-system/components.md) | No Change Required | The pattern for original and simulated results is defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-05, JTBD-06
- **Stories and criteria:** US-14; AC-02.5, AC-11.2, AC-18.6
- **Requirements and rules:** FR-08, BR-17, INV-12
- **Decisions:** UX-03, UX-04, OQ-06, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md)
- **Design System:** [Components](../design-system/components.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T011](T011-report-charts.md): completes the report that must remain unchanged beside the simulation

## Acceptance Criteria

- [x] **1.** With an original offer of $2,000.00, simulating $2,400.00 shows $1,960.00, $49.00, 106.9%, and *Consider accepting* (AC-14.1).
- [x] **2.** During that simulation, every original input, result, chart value, and recommendation is unchanged (AC-14.2), and simulated values are labeled in text beside them (AC-14.3).
- [x] **3.** Reset returns to the original offer, or to empty (AC-14.4), and only the offer can be changed (AC-14.5).
- [x] **4.** A pricing-only report starts with an empty simulator. $2,400.00 gives results without a comparison, and the report stays pricing-only (AC-14.6).
- [x] **5.** The same amount gives identical results as customer offer and as simulated offer (AC-14.7), and an amount equal to the original is not active (AC-14.9).
- [x] **6.** 0 and "abc" show an error and no simulated results, with original results visible (AC-14.8).
- [x] **7.** Changing a wizard value resets the simulation; opening a step without a change keeps it (AC-02.5).
- [x] **8.** Refreshing with an active simulation at $2,400.00 restores the same report and simulation (AC-11.2). Changing the theme changes no input, result, or simulation (AC-18.6).
- [x] **9.** The simulator meets the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [x] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Interaction test | Component |
| 2 | Compare the original sections before and after | Component |
| 3 | Interaction tests for both report forms | Component |
| 4 | Interaction test | Component |
| 5 | Compare both displays; 2000 and 2000.00 | Component |
| 6 | Interaction test | Component |
| 7 | Journey test | Integration |
| 8 | Integration tests, including an unfinished wizard step for the theme | Integration |
| 9 | Keyboard, 360 px, and screen reader | Manual |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** the entry below. No code changed.

**Summary:** The owner did the VoiceOver check on the simulator and reported that it passed. The browser and its version were not given. Criterion 9 is therefore Passed, and H8 and H9 of the handoff checklist as well.

### 2026-12-14 — PENDING_VERIFICATION

**Started from:** Planned, on the branch of the T012 completion record (based on `efc9f86`). The owner asked to implement it directly, so there was no separate grooming. T011 was Completed, every decision was approved, and the plan matched the code. Baseline: 513 tests passed.

**Summary:** The report has a negotiation simulator. The state, validation, and calculation already existed, so this task adds the interface and its tests. All work is built. VoiceOver still has to be done by the owner.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `components/simulator/Simulator.tsx` | Created | Field, Reset, explanation, and announcement |
| `components/simulator/SimulationResults.tsx` | Created | Simulated outcome beside the original one, without controls, so that the PDF can show it |
| `components/simulator/OfferOutcome.tsx` | Created | Earnings, target achievement, and recommendation of one offer |
| `hooks/useSimulatedOffer.ts` | Created | Text and error of the field |
| `components/report/EarningsBreakdown.tsx` | Modified | The name of the offer can be "Simulated offer" |
| `helpers/formatting.ts`, `components/wizard/OfferStep.tsx` | Modified | The announced text moved to a shared function, unchanged |
| `pages/ReportPage.tsx` | Modified | Places the simulator after the recommendation |
| `tests/components/simulator.test.tsx` | Created | 21 tests |
| `tests/components/report.test.tsx` | Modified | Expects the new section |

**Decisions applied:** UX-03, UX-04, OQ-06, BR-17, INV-12, TDR-04, TDR-06

**Approved deviations:** Grooming was skipped, as the owner asked.

**Choices within the plan**

- The simulated outcome comes before the original one, so that it is near the field on a small screen.
- While no simulation is active, a sentence says what to enter. The original results are then only in the report above.
- Enter shows the error of an invalid amount. Results need no button, because they appear while typing.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Test AC-14.1; browser | $1,960.00, $49.00, 106.9%, Consider accepting | Passed |
| 2 | Test AC-14.2 compares the exact content of all other sections, with drawn charts; test AC-14.3 | Nothing changed; both sides are labeled in text | Passed |
| 3 | Tests AC-14.4 and AC-14.5; Reset by keyboard in the browser | Returns to 2000, or to empty. Only one field exists | Passed |
| 4 | Test AC-14.6 | Results without a comparison; the rest of the report is unchanged | Passed |
| 5 | Tests AC-14.7 with four amounts, AC-14.9 with 2000 and 2000.00 | Identical; not active | Passed |
| 6 | Tests AC-14.8; "abc" in the browser | Error, no simulated results, report unchanged | Passed |
| 7 | Two journey tests AC-02.5 | Kept without a change, reset after one | Passed |
| 8 | Tests AC-11.2 and AC-18.6, also with an unfinished step; browser | Same text after a refresh and after a theme change | Passed |
| 9 | Browser, see below. **VoiceOver not done** | No problem left in what was checked | Not Executed |
| 10 | Belongs to finalization | — | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm --prefix frontend run check` | Exit 0: format, lint, types, 534 tests passed, coverage thresholds, build |
| `npm --prefix frontend audit` | 0 vulnerabilities |

**Manual checks:** In the built-in browser (Chromium), with the production build. Layout measured in 56 combinations: both themes, 360 to 1280 px, text at 100% and 200%, normal and extreme amounts; nothing in the simulator was cut off. Viewed at 360 px in Dark and at 1280 px in both themes. By keyboard: type, Enter, Tab to Reset, Reset. 30 changes of the amount took 11 ms at the median and 54 ms at most, below the 100 ms of AC-17.5. No console errors.

Twelve deliberate mistakes were all caught by the tests.

**Not executed:** VoiceOver: it needs the owner. Firefox and Safari: covered by [T015](T015-release-verification.md).

**Self-review:** Found and fixed: with text at 200% on a 360 px screen, very large amounts left the simulated cards. The frame now gives the cards its whole width there.

**Found outside this task, not changed:** with an offer of $100,000,000.00 and text at 200%, the amount in "Your inputs" leaves its card at 1024 px, and the page scrolls 24 px sideways. It also happens without a simulation.

**Handoff checklist:** H1 to H7 and H10 to H12 passed. H8 and H9 not executed, because of VoiceOver.

**For the reviewer:** Start with `Simulator.tsx` and `useSimulatedOffer.ts`.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** All uncommitted changes on `feat/T013-simulator`, based on `077363d` (its content is the same as `main` at `cb8827e`): 5 modified and 5 created files in `frontend/src/`, this task, and the index. Every file belongs to the task. Reviewed in the same session that wrote the code.

**Requirements:** current. No PRD, TDR, or design document changed since the work began, except the status of US-12.

**Findings:** none.

**Acceptance criteria**

| Criterion | Evidence seen in this review | Status |
| --- | --- | --- |
| 1 | Production build: the values of AC-14.1, also calculated independently | Passed |
| 2 | Test AC-14.2 read: it compares the complete content of the 8 other sections with drawn charts. Production build: the text of the other sections stayed the same for 8 typed values. Both sides are labeled in text | Passed |
| 3 | Production build: Reset without an offer empties the field. Tests AC-14.4 and AC-14.5 read | Passed |
| 4 | Production build: after the offer was removed, the simulator is empty, and 2400 gives one outcome without "Original". No offer section appears | Passed |
| 5 | Both offers use the same calculation and the same components. Tests AC-14.7 and AC-14.9 read; 2000.0 not active in the production build | Passed |
| 6 | Production build: "abc" with the Tab key shows the error. Amounts above the limit, negative, with a comma, with three decimals, or with an exponent give no outcome | Passed |
| 7 | Production build: an invalid and an emptied field are also kept after a step without a change; a changed offer resets | Passed |
| 8 | Tests AC-11.2 and AC-18.6 read; they create the application again and compare everything | Passed |
| 9 | Production build: 70 layout combinations in both themes, 320 to 1024 px, text at 100% and 200%, nothing cut off in the simulator. Focus is visible, the order is field then Reset, and the outcome is announced. Contrast of the "Simulated" badge in Light 5.87:1. VoiceOver done by the owner, reported as passed on 2026-12-14 | Passed |
| 10 | Belongs to finalization | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 534 tests passed | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| 44 simulated offers calculated with exact fractions from BR-01 and BR-06 to BR-14, outside the project's code, with many one cent around both limits | All 8 displayed values of each are identical in the production build | Passed |
| Imports | All follow the dependency rules | Passed |

**Approval checklist:** A1, A2 (except criterion 10), and A3 to A16 passed.

**Approved deviations:** Grooming was skipped, as the owner asked.

**Remaining risks and limitations:** Firefox and Safari are covered by [T015](T015-release-verification.md).

**Outside this task:** the overflow in "Your inputs" that the Implementation Record describes.

**Next action:** `finalize-task`

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#25](https://github.com/Rowan-habashy/ratecraft/pull/25), merged with the owner's approval as `d172737`
**Preview:** <https://ratecraft-git-feat-t013-simulator-rowans-projects-7a8d847a.vercel.app>, commit `d0b2b08`: simulation, refresh, and Reset correct at 360 px in Dark
**Production:** <https://ratecraft-one.vercel.app>, deployment of `d172737` succeeded. It serves the same files as the reviewed build. At 1280 px in Light: $2,400.00 gives the expected outcome, and the rest of the report stays the same. The simulation is kept after a refresh and after a step without a change, and reset by a changed income. "abc" shows the error, and Reset brings back 2000; no console errors
**Definition of Done:** all checks passed
**Story status:** US-02, US-11, and US-14 changed to Implemented: all their criteria are verified and in production, together with [T008](T008-home-page-and-wizard-start.md), [T009](T009-project-and-offer-steps.md), and [T010](T010-financial-report.md). US-18 still needs [T015](T015-release-verification.md)
**Follow-ups:** with an offer of $100,000,000.00 and text at 200%, the amount in "Your inputs" leaves its card at 1024 px

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the review, and the build gives the same files.

**Acceptance criteria:** 1 to 9 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 10 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 534 tests passed; formatting, lint, types, coverage thresholds, and build clean, except the known notice about file size | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage

**Documentation updated:** the task index. System design and Design System already described the result.

**Related stories:** US-14, US-02 (.5), US-11 (.2), US-18 (.6)

**Branch:** `feat/T013-simulator`

**Approved deviations:** Grooming was skipped, as the owner asked.

**Still to verify:** pull request checks, preview, merge, and production
