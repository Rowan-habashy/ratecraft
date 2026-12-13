# T008 — Build the home page and the first wizard step

**Status:** Completed

## What

A beginner needs to start quickly and learn the hourly rate that their goals require.

**Expected outcome:** from the home page, a freelancer opens step 1, enters four values, and sees their target and minimum rate update as they type.

**In scope**

- Home page with purpose, privacy statement, and start action
- Wizard frame with step progress, title, and actions
- Reusable text field with unit, help, and error
- Step 1 with live results
- Display of session notices

**Out of scope**

- Steps 2 and 3: [T009](T009-project-and-offer-steps.md)
- Cancel: [T012](T012-cancel-and-start-over.md)

## Why

This is the first complete value for ROLE-01 (JTBD-01). It also establishes the field and step patterns that the rest of the wizard reuses.

## How

1. Show the page for the current screen in `App`, with pages in `pages/`. One effect compares the screen with the previous one. If it changed, it moves focus to the new title, so that the page starts at its top, and it always keeps the browser's page title current. Focus does not move when RateCraft first opens, also not with a restored session.
2. Build `HomePage` with what RateCraft does, that information is processed on the device and not sent anywhere, and that the entered figures are not saved permanently. Its headline uses Display and replaces the heading "RateCraft", so the test from T001 changes with it.
3. Build the wizard frame in `components/wizard/`: full screen, with the header and step progress, following [Components](../design-system/components.md). The step names are "Goals and rate", "Project and price", and "Customer offer", defined beside `WIZARD_STEPS`. Progress is a list. The current and completed states are text as well as icons, and the current step is marked for assistive technology.
4. Build the text field in `components/ui/`: visible label, unit, help, and error linked to the input, decimal keypad hint, and no number input ([TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)). Labels are the terms of [Terminology](../../PRDs/terminology-and-inputs.md#terminology). Turn off the browser's own suggestions, because the browser would otherwise keep typed amounts after the session ends.
5. The field keeps only whether it was visited. Its error appears after leaving it or trying to continue. A field that opens with invalid text, after a refresh or Back, counts as visited, so that the same error returns (AC-11.1).
6. Provide the errors of the current step through a hook, because components must not import schemas. It uses `STEP_SCHEMAS` and `validateInputs`, so that the page and the reducer always agree.
7. Build step 1 as a form with its four inputs. Enter and Continue both submit it. The expense help explains that a cost is entered as either monthly or project expense, not both.
8. If the step has errors, stay, show all of them, and move focus to the first invalid field. Pressing Continue must not take focus from the field before the click is complete. Otherwise the error appears first, moves the button away, and the click is lost.
9. Show the [key figures](../../PRDs/workflows-and-report.md#key-figures) for step 1 from the results hook, each with its meaning, in a key amount component that later steps and the report reuse. While inputs are missing or invalid, name the fields that are needed.
10. Announce changed results politely after typing pauses, in a separate area for screen readers, and stop the timer when the step closes. An error that appears after leaving a field is also announced politely.
11. Show session notices as Information messages above the content of every screen, until dismissed. Extend `Message` with an optional dismiss button of 44 × 44 px. After dismissing, move focus to the title.
12. Until [T009](T009-project-and-offer-steps.md) is built, Continue opens a step 2 with only its title, a sentence that it is not available yet, and Back, so that the published page never reaches an empty screen. Use the same page for later screens, which nothing can open yet.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Key figures](../../PRDs/workflows-and-report.md#key-figures) | Update Required | The documents did not say which figures appear in step 1 |
| [Components](../design-system/components.md) | No Change Required | Form, message, and progress patterns are defined |
| [Workflows](../../PRDs/workflows-and-report.md#workflows) | No Change Required | The flow is defined |

**Approved changes made:** On 2026-12-13: OQ-26 added to the decisions, and "Key figures" to the workflows document. Grooming needed no further change.

**Source revision:** `45d0b38`, reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-01
- **Stories and criteria:** US-01; AC-09.1, AC-11.3, AC-11.4, AC-16.4. Prepares AC-09.2 to AC-09.6, AC-10.12 to AC-10.15, and AC-11.1
- **Requirements and rules:** FR-01, FR-06, NFR-05, NFR-06, BR-01, BR-02, INV-13
- **Decisions:** BD-02, OQ-01, OQ-26, DD-01, DD-03, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **System design:** [Architecture](../system-design/architecture.md#dependency-rules), [Validation and state](../system-design/validation-and-state.md)
- **Design System:** [Components](../design-system/components.md), [Typography and layout](../design-system/typography-and-layout.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T003](T003-design-foundation-and-themes.md): provides the page shell and components
- [T006](T006-input-validation.md): provides the errors
- [T007](T007-session-state-and-recovery.md): provides the session, notices, and results

## Acceptance Criteria

- [x] **1.** Start opens the full-screen wizard at step 1 of 3 (AC-09.1), with focus on its title.
- [x] **2.** The reference inputs show $45.83 and $50.93, and the cases in AC-01.3 to AC-01.7 show their documented amounts (AC-01.1, AC-01.3 to AC-01.7).
- [x] **3.** The target description says that it is after commission, before taxes, and covers monthly expenses and income (AC-01.2).
- [x] **4.** Results update without a submit action, and are absent, with a hint, while an input is missing or invalid.
- [x] **5.** Continuing with a blank or invalid field keeps the step, shows a linked error, keeps the typed text, and moves focus to the first such field. Correcting it restores the result.
- [x] **6.** After damaged data is discarded, home shows the notice (AC-11.3). With Session Storage blocked, the wizard works and shows the notice (AC-11.4).
- [x] **7.** Home states that information is processed on the device and not sent anywhere (AC-16.4).
- [x] **8.** Home and step 1 meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [x] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Interaction test. Opening RateCraft, also with a restored session, does not move focus | Component |
| 2 | Type the values and read the results | Component |
| 3 | Text test | Component |
| 4 | Interaction tests, also that a pause in typing gives one announcement, with controlled time | Component |
| 5 | Interaction tests for a blank, a malformed, and an out-of-range value, with Enter and Continue, and for invalid text after a refresh. In a browser, select Continue with the pointer near its top edge while an invalid field has focus | Component, Manual |
| 6 | Tests with prepared storage, including dismissing and where focus goes | Component |
| 7 | Text test | Component |
| 8 | Keyboard, 360 px, 200% text, the largest AC-01.7 amounts, and an accessibility scan. A person listens with a screen reader | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** documentation and code at `45d0b38`.
- **Main findings:**
  - The header, button, card, message, session, notices, validation, and results exist. Pages, text field, progress, and key amount do not.
  - Tried in a browser: an error that appeared on leaving a field moved Continue by 60 px, and the click was lost. Keeping focus in the field while the button is pressed corrected it.
  - Components may not import schemas, and no hook returned the errors of a step.
  - The plan did not say what happens to an error after a refresh, whether focus moves when RateCraft opens, where focus goes after dismissing a notice, or what the steps are called.
  - Browsers can remember text typed into forms, which would contradict the statement on the home page.
  - The existing message has no dismiss button, and a T001 test expects the heading that home replaces.
- **Changes made:** all steps; source revision, references, dependencies, and verification. Scope and acceptance criteria are unchanged.
- **Decisions:** none needed. Step names come from the documented workflow and terms. The other refinements follow from AC-10.13, AC-10.14, AC-11.1, AC-16.3, the dependency rules, and the accessibility rules.
- **Definition of Ready:** all checks passed. TR4: T007 is completed in production; its record is in [Rowan-habashy/ratecraft#12](https://github.com/Rowan-habashy/ratecraft/pull/12), which must be merged before implementation starts.
- **Remaining:** nothing that blocks. The grooming of [T009](T009-project-and-offer-steps.md) must settle the keyboard order of Back and Continue, because their visual order differs between small and wide screens.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW

The two checks that were missing for criterion 8 were performed by the owner. No code changed.

| Check | Result | Status |
| --- | --- | --- |
| VoiceOver: titles, fields, errors, and changed rates on home and step 1 | The owner reported that everything passed | Passed, reported by the owner |
| Lighthouse accessibility: home and step 1, in Light and Dark | The owner reported that everything passed. The scores were not given | Passed, reported by the owner |

**Handoff checklist:** H1 to H9, H11, and H12 passed. H10 is not applicable.

### 2026-12-13 — PENDING_VERIFICATION (corrections after review)

**Started from:** the code review of 2026-12-13, with CR-001 and CR-002 open.

| Finding | Correction | Evidence |
| --- | --- | --- |
| CR-001 | `components/ui/announcement.tsx` now compares the text with the one before it, not with the first one. Only the text at opening stays silent | `goals-step.test.tsx`, "T008 CR-001 …", failed before the correction and passes now. The same steps in the development build in the built-in browser: silent on opening, empty after clearing, silent during the pause, and then announced |
| CR-002 | `constants/wizard-steps.ts` imports nothing. The type is taken from the names themselves | No import is left in `constants/`. In a temporary copy, a missing step name was still a type error |

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 375 tests, 0 failed |
| `npm audit` | 0 vulnerabilities |

**Not affected:** layout, colors, and focus, so the manual checks below still hold.

**Not executed:** screen reader, and Lighthouse or axe scan. Both need the owner. Criterion 8 stays open until then.

**Handoff checklist:** unchanged. H8 and H9 wait for these two checks.

### 2026-12-13 — PENDING_VERIFICATION

**Started from:** Ready, branch `feat/T008-home-and-step-1` from `e17509d`. `npm run check` passed with 351 tests before the first change.

**Summary:** a freelancer can start on the home page, enter four values, and see the target and minimum rate while typing. Everything is built. Two checks of criterion 8 need a person: listening with a screen reader, and an accessibility scan.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `App.tsx` | Modified | Page for the current screen, page title, focus, and notices |
| `pages/HomePage.tsx`, `pages/WizardPage.tsx` | Created | Home; connects the session to the steps |
| `components/wizard/WizardFrame.tsx`, `StepProgress.tsx` | Created | What every step has in common; progress |
| `components/wizard/GoalsStep.tsx`, `RateSummary.tsx` | Created | Step 1 and its results |
| `components/ui/text-field.tsx`, `key-amount.tsx`, `announcement.tsx` | Created | Reusable field, amount with meaning, and delayed announcement |
| `components/ui/message.tsx` | Modified | Optional dismiss button |
| `components/layout/SessionNotices.tsx` | Created | Texts of both notices |
| `hooks/useStepErrors.ts` | Created | Errors of a step |
| `constants/wizard-steps.ts` | Modified | Step names |
| `tests/components/goals-step.test.tsx`, `session-notices.test.tsx` | Created | Tests |
| `tests/components/App.test.tsx` | Modified | Home and focus. Replaces the T001 heading test, as planned |
| `tests/setup/stored-session.ts`, `tests/components/session.test.tsx` | Created, modified | A test helper moved to a shared file |

**Decisions applied:** BD-02, OQ-01, OQ-23, OQ-26, DD-01, DD-03, TDR-04, TDR-05

**Choices within the plan**

- An amount uses a smaller text size when its card is very narrow, following the number rules of the Design System. This happens only with very large text.
- The temporary page tells the user that the figures from step 1 are kept.

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 | `App.test.tsx`: Start, title, and focus; no focus change when RateCraft opens | Passed |
| 2 | `goals-step.test.tsx`: the six cases, typed into the fields | Passed |
| 3 | `goals-step.test.tsx`: text of the target | Passed |
| 4 | `goals-step.test.tsx`: changed, missing, and returning values; one announcement after a pause | Passed |
| 5 | `goals-step.test.tsx`: three kinds of errors, Enter, Continue, and a refresh. Browser: Continue pressed 6 px below its top edge with an invalid field showed the error and kept focus | Passed |
| 6 | `session-notices.test.tsx`: damaged data, blocked storage, and dismissing | Passed |
| 7 | `App.test.tsx`: both statements | Passed |
| 8 | See the manual checks. Screen reader and scan are missing | Not Executed |
| 9 | Confirmed at finalization | Not Executed |

**Tests added or updated:** 24 added, and one replaced by them.

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 374 tests, 0 failed |
| `npm audit` | 0 vulnerabilities |

**Further check, outside the project:** seventeen deliberate mistakes in a temporary copy. The tests caught each one.

**Manual checks,** in the built-in browser on 2026-12-13

| Check | Result | Status |
| --- | --- | --- |
| Keyboard only, from home to step 2 | Every field and button reached in order, visible focus, Enter continues, and the new page starts at its top | Passed |
| 360 px, Light and Dark, with errors, notice, and the AC-01.7 amounts | Nothing cut off, no sideways scrolling | Passed |
| The same with 200% text | Found three problems: progress, long amounts, and the notice were too wide. Corrected and checked again | Passed |
| Contrast, calculated from the tokens on these screens | Text at least 5.07:1, edges and focus at least 3.31:1 | Passed |
| Roles, names, and headings in the accessibility tree | Correct | Passed |
| Production build: requests, storage, response, console | Only its own three files; Local Storage holds only the theme; results after at most 35 ms; no console messages | Passed |
| Screen reader | Needs a person with VoiceOver | Not Executed |
| Lighthouse or axe scan | Neither is installed in the project or available in the built-in browser | Not Executed |

**Self-review:** Start was not full width on small screens, as the Design System requires, and the number of step 3 stood alone on a line at 360 px. Both corrected.

**Handoff checklist:** H1 to H7, H11, and H12 passed. H8 and H9 wait for the two checks of criterion 8. H10 is not applicable.

**Limitations**

- The published script grows from 121 kB to 127 kB compressed.
- The temporary page of step 2 is published until T009.

**For the reviewer:** start with `GoalsStep.tsx`, `text-field.tsx`, and the effect in `App.tsx`. The riskiest parts are when an error appears and where focus goes.

## Code Review Record

### 2026-12-13 — APPROVED (re-review)

**Scope:** the corrections of CR-001 and CR-002 in three files: `announcement.tsx`, `wizard-steps.ts`, and `goals-step.test.tsx`. No other application file changed since the first review. The same session wrote the code, so this review is not fully independent.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | A separate test of the component in a temporary copy, also in Strict Mode: silent on opening, returning text announced after exactly one second, repeated changes announced once, and no timer left after closing. The new project test covers the reported steps |
| CR-002 | Resolved | No import is left in `constants/`. The type check passes |

**New findings:** None.

**Independent verification:** `npm --prefix frontend run check` passed with 375 tests, and `npm audit` reports 0 vulnerabilities.

**Acceptance criteria:** 1 to 7 as in the first review; the corrections cannot affect them, except 4, whose tests passed again. Criterion 8 passed, with the owner's report for VoiceOver and Lighthouse. Criterion 9 is confirmed at finalization.

**Approval checklist:** A1 to A14 and A16 passed. A15 is not applicable.

**Remaining risks and limitations:** the Lighthouse scores are not recorded. [T015](T015-release-verification.md) repeats the scan on every screen.

**Next action:** `finalize-task`.

### 2026-12-13 — CHANGES_REQUESTED

**Scope:** first review of the uncommitted work on `feat/T008-home-and-step-1`, based on `e17509d`. The same session implemented it, so this review is not fully independent. The implementation is recorded as `PENDING_VERIFICATION`, so it was reviewed for defects and could not be approved. No requirement, decision, or standard changed since grooming. No dependency or configuration changed.

**Files reviewed:** all files in the Implementation Record.

**Findings**

#### CR-001 — Figures that return to their first values are not announced
- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Accessibility · **Status:** Open
- **Location:** `frontend/src/components/ui/announcement.tsx:16`
- **Problem and evidence:** Open step 1 with valid values, after a refresh or Back. Clear billable hours and wait, so that the figures disappear. Enter 120 again and wait. The figures are visible again, but the area for screen readers stays empty. Shown with a test in a temporary copy. The same steps with another value in between are announced.
- **Expected / actual:** "Target hourly earnings: $45.83. Minimum gross hourly rate: $50.93." / nothing
- **Impact:** A screen reader user who corrects a mistake does not hear that the results are back.
- **Source:** [Accessibility rules](../design-system/accessibility-and-review.md#accessibility-and-keyboard), "Updates"; step 10 of this task; NFR-06
- **Recommended fix:** Stay silent only until the text changes for the first time, instead of comparing with the first text each time.
- **Verify by:** A component test with the steps above that fails without the fix. Opening a restored step must stay silent.

#### CR-002 — A constant imports a type from another folder
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Architecture · **Status:** Open
- **Location:** `frontend/src/constants/wizard-steps.ts:1`
- **Problem and evidence:** The file imports `WizardStep` from `types/`. Dependency rule 3 says that `constants/` imports nothing from other application folders. No other constant does. The sentence above the rules allows `types/` for every folder, so the document can be read both ways; the rule is the more specific text.
- **Expected / actual:** No import / one import of a type
- **Impact:** Small. It is removed at build time and creates no cycle.
- **Source:** [Dependency rules](../system-design/architecture.md#dependency-rules), rule 3
- **Recommended fix:** Define the names without the imported type. Their use in the components already checks that every step has one.
- **Verify by:** Type check, and a search for imports in `constants/`.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Code read; tests run | Step 1 of 3 opens with focus on its title. Opening RateCraft does not move focus | Passed |
| 2 | All six cases recalculated with exact fractions outside the project; tests run | Same amounts as documented and displayed | Passed |
| 3 | Text compared with AC-01.2 | All three parts are stated | Passed |
| 4 | Tests run | Figures follow the inputs, and are absent with a hint otherwise | Passed |
| 5 | Code read; tests run; the browser check of Continue in the Implementation Record, not repeated | As documented | Passed |
| 6 | Tests run | Both notices appear and can be dismissed | Passed |
| 7 | Text compared with AC-16.4 | Stated | Passed |
| 8 | See below. Screen reader and scan are missing | CR-001 | Failed |
| 9 | Finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 374 tests passed; build without warnings | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| 320 px (400% zoom), 640 px, and 1280 px with the largest amounts | Nothing cut off, no sideways scrolling, no console errors | Passed |
| 200% text at 1280 px with the largest amounts | Nothing cut off | Passed |
| Announcement after clearing and correcting a value | Silent | Failed, CR-001 |
| Imports compared with the dependency rules | One exception | Failed, CR-002 |
| Screen reader | Needs a person | Not Executed |
| Lighthouse or axe scan | Not available in this session | Not Executed |

**Approval checklist:** A1, A3, A6 to A9, A11, A13, and A14 passed, A14 without the two checks that need a person. Failed: A2 and A10 (CR-001), A4 (CR-002), A12 (no test for the situation of CR-001), and A16. A5 passed. A15 is not applicable.

**Approved deviations:** None.

**Remaining risks and limitations:** large text was imitated by changing the size of the page text. Browser settings also move the layout breakpoints, so the owner's check should include a larger text setting if possible.

**Next action:** `implement-task` for CR-001, and CR-002 with it. The owner performs the two open checks after that, because CR-001 changes what a screen reader says.

## Finalization Record

### 2026-12-13 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#13](https://github.com/Rowan-habashy/ratecraft/pull/13), merged with the owner's approval on 2026-12-13 as `78b4631`
**Preview:** <https://ratecraft-git-feat-t008-home-an-1fe407-rowans-projects-7a8d847a.vercel.app>, commit `f29067b`: start, an invalid value, both results, refresh, Continue and Back, the notice for damaged data, all three theme settings, and 360 px correct
**Production:** <https://ratecraft-one.vercel.app>, deployment of `78b4631` succeeded. It serves the same files as the reviewed build. The checks of the preview were repeated with the same results; no console errors
**Definition of Done:** all checks passed
**Story status:** US-01 changed to Implemented: AC-01.1 to AC-01.7 are verified and in production. US-09, US-11, and US-16 need later tasks
**Follow-ups:** [T009](T009-project-and-offer-steps.md) replaces the temporary page of step 2. The owner also asked for a wizard without the application header, which is planned separately

### 2026-12-13 — READY_FOR_PR

**Review approval:** 2026-12-13, after the corrections. No file in `frontend/` changed after the re-review.

**Acceptance criteria:** 1 to 8 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 9 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 375 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** DOD-01 to DOD-09 passed for this stage. DOD-03 covers the journey from home to step 1.

**Documentation updated:** the task index. No other document needed a change.

**Related stories:** completes AC-01.1 to AC-01.7, AC-09.1, AC-11.3, AC-11.4, and AC-16.4. US-01 can change to "Implemented" after production is verified. US-09, US-11, and US-16 need later tasks.

**Branch:** `feat/T008-home-and-step-1`

**Approved limitations:** None.

**Still to verify:** pull request checks, preview, merge, and production
