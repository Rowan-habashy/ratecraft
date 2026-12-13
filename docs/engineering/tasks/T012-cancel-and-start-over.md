# T012 — Add cancel and start over with confirmation

**Status:** Completed

## What

Users need a way to leave or begin again, without losing work by accident or leaving financial data behind.

**Expected outcome:** Cancel and Start over always ask first, and after confirmation nothing remains except the theme choice.

**In scope**

- Start over in the report and in the error boundary, with the confirmation from [T016](T016-full-screen-wizard.md)
- Proof that Cancel and Start over leave nothing behind, also while editing

**Out of scope**

- Cancel in the wizard, the dialog, and the Destructive button: built by [T016](T016-full-screen-wizard.md)
- Undoing a single edit: not chosen (OQ-07)

## Why

It protects against accidental loss (UX-01) and lets a freelancer clear private figures from a shared device (JTBD-07).

## How

1. Reuse the dialog and Destructive button from [T016](T016-full-screen-wizard.md).
2. Share one confirmation between Cancel and Start over. Its text states what will be lost: all inputs, or also the report when a step was opened from it.
3. Focus the safe action first, hold focus in the dialog, return it on close, and treat Escape as declining.
4. Send the existing Discard action once on confirmation. It already clears state and stored data ([T007](T007-session-state-and-recovery.md)).
5. Place "Start over" in the report. Cancel is already in the wizard. Ask even when nothing was entered (DD-05).
6. Add Start over, with the same confirmation, to the error boundary for a repeated failure ([TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)). It removes the stored session through a function from `context/` and reloads.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Colors](../design-system/colors.md) | No Change Required | OQ-28 was decided, and the token is defined |
| [Session behavior](../../PRDs/workflows-and-report.md#session-behavior) | No Change Required | Behavior is defined |

**Approved changes made:** On 2026-12-13: OQ-28 recorded as open in the decisions and the design decisions, and later decided. The dialog and Cancel moved to T016.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-07
- **Stories and criteria:** US-12; AC-18.9
- **Requirements:** FR-06, NFR-04, NFR-06
- **Decisions:** UX-01, OQ-07, OQ-28, DD-05, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **Design System:** [Components](../design-system/components.md), [Colors](../design-system/colors.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [Reliability and security](../engineering-standards/reliability-and-security.md)

## Dependencies

- [T010](T010-financial-report.md): provides the report and editing, where both actions also apply
- [T016](T016-full-screen-wizard.md): provides the dialog, the Destructive button, and Cancel

## Acceptance Criteria

- [x] **1.** Cancel in each step opens a dialog that says all inputs will be discarded. While editing from the report, it also names the report (AC-12.1, AC-12.4).
- [x] **2.** Declining or pressing Escape returns to the same step with nothing changed and focus restored (AC-12.2).
- [x] **3.** Confirming removes inputs, results, simulation, and stored data, and opens home (AC-12.3). Start over does the same (AC-12.5).
- [x] **4.** After discarding, a refresh or a new calculation shows no earlier value (AC-12.6).
- [x] **5.** The theme choice remains after confirmation (AC-18.9).
- [x] **6.** After a repeated unexpected error, the user can start over and reach a working home page.
- [x] **7.** The dialog and button meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, with at least 4.5:1 contrast for the hover text.
- [x] **8.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Interaction tests | Component |
| 2 | Interaction tests | Component |
| 3 | Interaction test; inspect storage | Integration |
| 4 | Integration test | Integration |
| 5 | Integration test | Integration |
| 6 | Test with a component that fails | Component |
| 7 | Keyboard, screen reader, 360 px, and contrast check | Manual |
| 8 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** the entry below. No code changed.

**Summary:** The owner did the remaining VoiceOver check on Start over in the report and reported that it passed. The browser and its version were not given. Criterion 7 is therefore Passed, and H8 and H9 of the handoff checklist as well.

### 2026-12-14 — PENDING_VERIFICATION

**Started from:** Planned, at `de432ea`. The owner asked to implement it directly, so there was no separate grooming. T010 and T016 were Completed, every decision was approved, and the plan matched the code. Baseline: 507 tests passed.

**Summary:** The report and the error page have "Start over", with the same confirmation as Cancel. After confirmation, only the theme choice remains. All work is built. VoiceOver still has to be done by the owner.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `components/ui/discard-dialog.tsx` | Created | The confirmation, taken from `CloseWizard` without changing its appearance |
| `components/wizard/CloseWizard.tsx` | Modified | Uses the shared confirmation |
| `components/report/StartOver.tsx` | Created | Start over in the report |
| `pages/ReportPage.tsx` | Modified | Places it beside the title, or below it on a small screen |
| `components/layout/ErrorBoundary.tsx` | Modified | Start over after an unexpected error |
| `context/session-storage.ts`, `main.tsx` | Modified | `removeStoredSession`, given to the error boundary |
| `tests/components/start-over.test.tsx` | Created | 6 tests |
| `tests/components/ErrorBoundary.test.tsx` | Modified | Gives the new property |

**Decisions applied:** UX-01, OQ-07, OQ-28, DD-05, TDR-04, TDR-05

**Approved deviations:** Grooming was skipped, as the owner asked.

**Choices within the plan**

- The error page always shows Start over, with the advice to reload first. Detecting a repeated failure would need another stored value.
- The error boundary receives the removing function from `main.tsx`, because components may not import from `context/`.
- On the error page, the safe answer is "Keep my inputs", because "Keep working" would not be true there.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Existing tests AC-12.1 and AC-12.4; browser | Each step asks and names what is lost, also the report while editing | Passed |
| 2 | Existing tests AC-12.2, new tests AC-12.5 for the report; browser | Nothing changed, focus returns | Passed |
| 3 | Tests AC-12.3 for Cancel while editing and for Start over, both with a simulated offer; storage inspected in the browser | Home opens, Session Storage is empty | Passed |
| 4 | Same tests: application created again, then a new calculation | All inputs empty | Passed |
| 5 | Test AC-18.9; browser | Dark stays, and is the only stored value | Passed |
| 6 | Test with a calculation that always fails; forced error in the browser | The error returns after a reload; Start over leads to a working home page | Passed |
| 7 | Browser, see below. **VoiceOver not done** | No problem found in what was checked | Not Executed |
| 8 | Belongs to finalization | — | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm --prefix frontend run check` | Exit 0: format, lint, types, 513 tests passed, coverage thresholds, build |
| `npm --prefix frontend audit` | 0 vulnerabilities |

**Manual checks:** In the built-in browser (Chromium), with the development server. Report and dialog at 360 px in Dark and at 1280 px in both themes; error page and its dialog at 360 px in Light, the dialog also with text at 200%. By keyboard: open, focus on the safe answer, focus stays in the dialog, Escape returns the focus, Discard. Measured hover contrast of Discard: 5.74:1 in Light, 6.47:1 in Dark. No console errors, except the one that was forced.

Eight deliberate mistakes were all caught by the tests.

**Not executed:** VoiceOver: it needs the owner. Firefox and Safari: covered by [T015](T015-release-verification.md).

**Self-review:** Found and fixed: the error boundary first imported from `context/`, which the dependency rules do not allow.

**Handoff checklist:** H1 and H3 to H7 and H10 to H12 passed. H2 not applicable: no financial logic changed. H8 and H9 not executed, because of VoiceOver.

**For the reviewer:** Start with `discard-dialog.tsx`, and compare it with the earlier `CloseWizard`.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** All uncommitted changes on `feat/T012-start-over`, based on `de432ea` (same as `main`): 6 modified and 3 created files in `frontend/src/`, this task, and the index. Every file belongs to the task. Reviewed in the same session that wrote the code.

**Requirements:** current. No PRD, TDR, or design document changed since the work began.

**Findings:** none.

**Acceptance criteria**

| Criterion | Evidence seen in this review | Status |
| --- | --- | --- |
| 1 | Production build: each of the three steps asks and names the inputs. Test AC-12.4 for editing from the report | Passed |
| 2 | Tests AC-12.2 and AC-12.5 read: they check the typed text, the stored session, and the focus | Passed |
| 3 | Production build: Cancel in each step, and Start over with and without an offer and with a simulated offer. Home opens, and Session Storage is empty | Passed |
| 4 | Tests create the application again and check the empty fields and the stored inputs of all steps | Passed |
| 5 | Test AC-18.9 with Dark. With System, no theme is stored by discarding | Passed |
| 6 | Production build with a forced error: Start over by keyboard leads to a working home page. The test covers the error that returns after a reload | Passed |
| 7 | Production build: error page with its dialog in Dark at 1280 px; report at 360 and 640 px with text at 200%, no overlap or sideways scroll. Appearance of the dialog unchanged from T016. Hover contrast from the Implementation Record. VoiceOver done by the owner on 2026-12-14 for Start over in the report | Passed |
| 8 | Belongs to finalization | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 513 tests passed | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| Storage that stops working while the report is open | Start over still opens home, and a new calculation is empty | Passed |
| Discard activated twice | Same result as once | Passed |
| Imports | No component imports from `context/` | Passed |

**Approval checklist:** A1, A2 (except criterion 8), and A4 to A16 passed. A3 not applicable: no financial logic changed.

**Approved deviations:** Grooming was skipped, as the owner asked.

**Remaining risks and limitations:** Firefox and Safari are covered by [T015](T015-release-verification.md).

**Outside this task:** In a step opened from the report, the step progress shows later steps as "Not started", although they are filled in. `StepProgress` was like this before this task.

**Next action:** `finalize-task`

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#23](https://github.com/Rowan-habashy/ratecraft/pull/23), merged with the owner's approval as `efc9f86`
**Preview:** <https://ratecraft-git-feat-t012-start-over-rowans-projects-7a8d847a.vercel.app>, commit `c346c21`: Cancel while editing, and Start over declined and confirmed, correct at 360 px in Dark; no console errors
**Production:** <https://ratecraft-one.vercel.app>, deployment of `efc9f86` succeeded. It serves the same files as the reviewed build. At 1280 px in Dark: the same journey correct, storage holds only the theme choice afterwards, a new calculation is empty, and a refresh opens home; no console errors
**Definition of Done:** all checks passed
**Story status:** US-12 changed to Implemented: all its criteria are verified and in production, together with [T016](T016-full-screen-wizard.md) (AC-12.1, AC-12.2). US-18 needs [T013](T013-negotiation-simulator.md) and [T015](T015-release-verification.md)
**Follow-ups:** the step progress shows later steps as "Not started" while editing from the report

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the review.

**Acceptance criteria:** 1 to 7 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 8 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 513 tests passed; formatting, lint, types, coverage thresholds, and build clean, except the known notice about file size | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage

**Documentation updated:** source structure, because the confirmation is no longer part of the wizard; the task index.

**Related stories:** US-12 (.3 to .6), US-18 (.9)

**Branch:** `feat/T012-start-over`

**Approved deviations:** Grooming was skipped, as the owner asked.

**Still to verify:** pull request checks, preview, merge, and production
