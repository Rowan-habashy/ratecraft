# T016 — Give the wizard its own full-screen layout

**Status:** Completed

## What

The wizard shares the application header with every other screen, which distracts from the form, and it offers no way to leave.

**Expected outcome:** while the wizard is open, only progress, the step, and a close button are visible. Closing asks first, and then returns to the home page with its header.

**In scope**

- Wizard without wordmark and theme switch
- Close button (X) at the top right, with the confirmation
- Destructive button and its color token

**Out of scope**

- Start over in the report and the error boundary: [T012](T012-cancel-and-start-over.md)
- Steps 2 and 3: [T009](T009-project-and-offer-steps.md)
- Financial logic, validation, and state

## Why

A focused screen helps a freelancer finish (FR-06). Without a way out, step 1 can only be left by closing the tab, and private figures stay behind until then (UX-01, JTBD-07).

## How

1. Show `Header` in `App` only outside the wizard. In the wizard, show a bar with only the close button, as the header landmark.
2. Keep progress, title, and form in the existing column of at most 640 px.
3. Build the close button with its confirmation in `components/wizard/`, with the Radix alert dialog ([TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md)). It focuses the safe action, holds focus, closes with Escape, and returns focus.
4. The text says that all inputs will be discarded, and also names the report when the step was opened from it. Ask even when nothing was entered (DD-05).
5. Send the existing discard action on confirmation. Nothing in `context/` changes. The existing effect in `App` then moves focus to the home title.
6. Add the Destructive button variant and the Destructive Foreground token (OQ-28).

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Decisions](../../PRDs/decisions.md) | Update Required | OQ-28 decided; OQ-33 added |
| [User stories](../../user-stories.md) | Update Required | AC-18.3 said that every screen has the theme switch |
| [Themes](../design-system/themes-and-pdf.md), [Components](../design-system/components.md), [Colors](../design-system/colors.md) | Update Required | Header in the wizard, wizard screen pattern, and the new token |
| [Source structure](../system-design/source-structure.md) | Update Required | Wording |
| [Session behavior](../../PRDs/workflows-and-report.md#session-behavior) | No Change Required | Cancel is defined |

**Approved changes made:** all of the above on 2026-12-13, as the product owner requested the layout and chose the color.

**Source revision:** `f29067b`, reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-07
- **Stories and criteria:** AC-12.1, AC-12.2. Prepares AC-12.3, AC-12.4, AC-12.6, and AC-18.9
- **Requirements:** FR-06, NFR-04, NFR-06
- **Decisions:** UX-01, OQ-07, OQ-28, OQ-33, DD-05, [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md)
- **Design System:** [Components](../design-system/components.md), [Typography and layout](../design-system/typography-and-layout.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T008](T008-home-page-and-wizard-start.md): provides the wizard. Its review is approved and its pull request is open. This branch builds on it, so T008 must be merged first

## Acceptance Criteria

- [x] **1.** In every wizard step, the wordmark and theme switch are absent. On home they are present, also after leaving the wizard (OQ-33).
- [x] **2.** A close button at the top right of every step opens a dialog that says all inputs will be discarded (AC-12.1). When the step was opened from the report, it names the report too.
- [x] **3.** "Keep working" and Escape return to the same step with nothing changed, and focus returns to the close button (AC-12.2).
- [x] **4.** "Discard" removes the stored session and opens home with focus on its title. A new calculation starts empty, and the theme stays.
- [x] **5.** Progress, fields, results, Continue, and Back work as before, and no file for calculations, validation, or state changes.
- [x] **6.** Wizard and dialog meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [x] **7.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 to 4 | Interaction tests with the complete application | Component |
| 5 | Existing tests stay unchanged and pass; list of changed files | Component, Manual |
| 6 | Keyboard, 360 px, wide screen, 200% text, both themes, and contrast. A person listens with a screen reader | Manual |
| 7 | Confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW

The two open checks of criterion 6 were performed by the owner. CR-001 was corrected in the plan of T009. No application code changed. The branch now starts from `3af781d`.

| Check | Result | Status |
| --- | --- | --- |
| VoiceOver: close button and dialog | The owner reported that it passed | Passed, reported by the owner |
| Lighthouse accessibility: step 1 in Light and Dark | The owner reported that it passed. The scores were not given | Passed, reported by the owner |

### 2026-12-13 — PENDING_VERIFICATION

**Started from:** branch `feat/T016-full-screen-wizard` from `f29067b`, the approved commit of T008. The owner asked for the change directly, so it was planned and implemented in one session, without a separate grooming.

**Files** (in `frontend/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `src/App.tsx` | Modified | Header on home, close button in the wizard, spacing |
| `src/components/wizard/CloseWizard.tsx` | Created | Close button and confirmation |
| `src/components/ui/button.tsx`, `src/styles/tokens.css` | Modified | Destructive variant and token |
| `src/tests/components/close-wizard.test.tsx` | Created | 8 tests |
| `package.json`, `package-lock.json` | Modified | `radix-ui`, approved in TDR-02 |

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 to 4 | `close-wizard.test.tsx`, and the same steps in the browser | Passed |
| 5 | Existing tests are unchanged and pass. Continue and Back checked in the browser. No file changed in `context/`, `helpers/`, `schemas/`, `hooks/`, `constants/`, or `types/` | Passed |
| 6 | See the manual checks. Screen reader and scan are missing | Not Executed |
| 7 | Confirmed at finalization | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 383 tests, 0 failed |
| `npm install` | 0 vulnerabilities |

**Further check, outside the project:** five deliberate mistakes in a temporary copy. The tests caught each one.

**Manual checks,** in the built-in browser on 2026-12-13

| Check | Result | Status |
| --- | --- | --- |
| 1280 px Light, 800 px Dark, 360 px Dark | Column centered, close button at the top right, no sideways scrolling | Passed |
| Keyboard | Tab reaches the close button first. Focus stays in the dialog, and Escape returns it | Passed |
| Dialog at 360 px with 200% text | Nothing cut off | Passed |
| Contrast of the Destructive button on hover, calculated | 5.73:1 Light, 6.46:1 Dark | Passed |
| Screen reader, and Lighthouse or axe scan | Need the owner | Not Executed |

**Limitations**

- The published script grows from 127 kB to 141 kB compressed, because of the dialog package.
- The theme cannot be changed inside the wizard. It follows the choice made on home, or the device.

## Code Review Record

### 2026-12-13 — APPROVED (re-review)

**Scope:** the correction of CR-001 and the checks performed by the owner. The application files are identical to those of the first review, compared by checksum. The same session wrote the code, so this review is not fully independent.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | The plan of T009 now points to this task |
| CR-002 | Open, suggestion | Does not prevent approval |

**New findings:** None.

**Independent verification:** `npm --prefix frontend run check` passed with 383 tests on top of `3af781d`, and `npm audit` reports 0 vulnerabilities.

**Acceptance criteria:** 1 to 5 as in the first review. Criterion 6 passed, with the owner's report. Criterion 7 is confirmed at finalization.

**Approved deviations:** the owner accepted on 2026-12-13 that this task was implemented without a separate grooming.

**Approval checklist:** A1, A2, and A4 to A16 passed. A3 is not applicable.

**Remaining risks and limitations:** the Lighthouse scores are not recorded. [T015](T015-release-verification.md) repeats the scan on every screen.

**Next action:** `finalize-task`.

### 2026-12-13 — PENDING_VERIFICATION

**Scope:** first review of the uncommitted work on `feat/T016-full-screen-wizard`, based on `f29067b`, which is now in `main` as `78b4631`. The same session implemented it, so this review is not fully independent.

**Prerequisites:** R1 is not met. The task has no Grooming Record, because the owner asked for the change directly. The owner must accept this before approval. R3 is not met, because two checks need the owner, so the task was reviewed for defects and could not be approved.

**Files reviewed:** all files in the Implementation Record, and the changed documents.

**Findings**

#### CR-001 — The plan of T009 points to the wrong task for Cancel
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Documentation · **Status:** Open
- **Location:** `docs/engineering/tasks/T009-project-and-offer-steps.md:22`
- **Problem and evidence:** It says that Cancel belongs to T012. This task builds it.
- **Expected / actual:** T016 / T012
- **Impact:** Someone who grooms T009 could plan around a missing close button.
- **Source:** Scope of this task and of T012
- **Recommended fix:** Change the link.
- **Verify by:** Reading the line.

#### CR-002 — The close button scrolls out of view
- **Severity:** Suggestion · **Blocking:** No · **Type:** Suggestion · **Category:** Usability · **Status:** Open
- **Location:** `frontend/src/App.tsx:40`
- **Problem and evidence:** In a step that is longer than the window, the button leaves the window with the top of the page. No rule requires it to stay.
- **Impact:** The user scrolls up to leave.
- **Recommended fix:** Keep it visible only if the owner wants it. It must then not cover the form on small screens.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Code read; tests run; browser | Header absent in all three steps, and back on home | Passed |
| 2 | Code read; tests run; browser, also as opened from the report | Both texts are correct | Passed |
| 3 | Tests run; browser | Step, text, and focus are kept | Passed |
| 4 | Tests run; browser | Nothing is stored afterwards; focus on the home title | Passed |
| 5 | List of changed files; existing tests | No file for calculations, validation, or state changed | Passed |
| 6 | Browser. Screen reader and scan are missing | No defect found | Not Executed |
| 7 | Finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 383 tests passed; build without warnings | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Dialog at 320 × 300 px with 200% text | Taller than the window; it scrolls, and the page behind it does not | Passed |
| Screen reader, and Lighthouse or axe scan | Need the owner | Not Executed |

**Approval checklist:** A1, A4 to A9, A11 to A13, and A16 passed. Not executed: A2, A10, and A14, because of the two open checks. A3 is not applicable, because no amount changed. A15 waits for the owner to accept the missing grooming.

**Remaining risks and limitations:** the report shares the layout of the wizard until [T010](T010-financial-report.md) adds its page. T010 must show the header there.

**Next action:** the owner performs the two checks and accepts the missing grooming. Then a short re-review.

## Finalization Record

### 2026-12-13 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#15](https://github.com/Rowan-habashy/ratecraft/pull/15), merged with the owner's approval on 2026-12-13 as `85425fe`
**Preview:** <https://ratecraft-git-feat-t016-full-sc-b730dc-rowans-projects-7a8d847a.vercel.app>, commit `4a8234b`: header on home only, both results, Continue and Back, the dialog, Keep working, and Discard correct at 360 px in Dark
**Production:** <https://ratecraft-one.vercel.app>, deployment of `85425fe` succeeded. It serves the same files as the reviewed build. The checks of the preview were repeated with the same results; no console errors
**Definition of Done:** all checks passed
**Story status:** none changed. US-12 needs [T012](T012-cancel-and-start-over.md)
**Follow-ups:** CR-002, whether the close button stays visible in long steps, is for the owner to decide

### 2026-12-13 — READY_FOR_PR

**Review approval:** 2026-12-13. No file in `frontend/` changed after the review.

**Acceptance criteria:** 1 to 6 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 7 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 383 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage.

**Documentation updated:** see Documentation Impact, the task index, and the plans of T009, T012, and T015.

**Related stories:** completes AC-12.1 and AC-12.2. US-12 needs [T012](T012-cancel-and-start-over.md).

**Branch:** `feat/T016-full-screen-wizard`

**Approved limitations:** None.

**Still to verify:** pull request checks, preview, merge, and production
