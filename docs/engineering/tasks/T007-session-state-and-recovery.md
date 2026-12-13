# T007 — Implement session state, results, and recovery

**Status:** Completed

## What

The wizard, report, and simulator share one session that must behave predictably, survive a refresh, and never hold outdated results.

**Expected outcome:** screens can read the session, send the documented actions, and receive current results from one hook.

**In scope**

- Reducer with all documented actions
- Separate state and dispatch contexts, and session hooks
- Saving, restoring, and discarding in Session Storage
- Notices for lost and unavailable storage
- Results hook for original and simulated offers

**Out of scope**

- All screens, including how notices look: [T008](T008-home-page-and-wizard-start.md) onward
- Theme: [T003](T003-design-foundation-and-themes.md)

## Why

Losing figures on a refresh is frustrating (US-11), and a simulation that changes the original offer would break trust (US-14). Rules in one tested reducer prevent both.

## How

1. Define the session types from [Data and calculations](../system-design/data-and-calculations.md): the screen, whether a step was opened from the report, the `InputDrafts` of [T006](T006-input-validation.md), and the simulated offer text. A simulated offer that was never changed is `undefined`, and one that the user emptied is an empty text, because the simulator treats them differently.
2. Implement the reducer in `context/` with exactly the actions in [Validation and state](../system-design/validation-and-state.md). It is pure and does not calculate money. It decides whether a step is valid with the schemas of T006. An impossible action returns the same state object:
   - Start works only on home, Change input only in a step, and Edit, Set simulated offer, and Reset simulation only in the report.
   - Continue needs a valid current step. From step 3 it opens the report only if all steps are valid.
   - Continue and Back keep the mark "opened from the report", and so does Update report when it opens an invalid step. Opening the report removes it.
3. Clear the simulated offer only when an input text really changes.
4. Provide state and dispatch through separate contexts (OQ-23), read through hooks that fail clearly without a provider, like `useTheme`. Add the provider in `main.tsx` and in the shared render function of the tests.
5. Restore once, while the state is first created, so that home does not appear for a moment. Use the Restore action for this. Reading changes nothing in storage: React runs it twice in Strict Mode.
6. Check the stored text with a strict stored-session schema in `schemas/`, with a format version and key from `constants/`. Text that is not JSON, another structure, and another version are all damaged. Invalid field values are normal. Home is never stored.
7. Open the stored screen only if all earlier steps are valid, and the report only if all steps are valid. Otherwise open the first invalid step. A step that is itself invalid opens as it was (AC-11.1).
8. After each change, save in one effect. On home, remove the stored session instead. This covers Discard and damaged data.
9. If saving fails, also remove the stored session. When storage is full, the browser keeps the older text, and a refresh would otherwise bring back outdated figures.
10. Expose the two notices with the provider, each with a way to dismiss it: session could not be restored, and progress will not survive a refresh. Keep them in the provider, so that a dismissed notice does not return on the next screen or after another failed save. They are not part of the stored session. Hold them in a small reducer: the React lint rules do not allow an effect to set simple state directly.
11. Build the results hook. It validates, calls the financial helpers, and returns the rate results, pricing results, and the offer results with their recommendation, each absent when an input it needs is missing or invalid. Rate results need only step 1. It also returns the validated pricing inputs, which the report shows.
12. Decide in the hook whether a simulation is active (BR-17), comparing numbers. Invalid or blank text is not active. Derive original results separately from simulated ones, and reuse them while their own inputs are unchanged, so that a simulation cannot change or recreate them.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Validation and state](../system-design/validation-and-state.md) | No Change Required | Actions and lifecycle are defined |
| [Session behavior](../../PRDs/workflows-and-report.md#session-behavior) | No Change Required | Behavior is defined |
| [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md) | No Change Required | Structure and storage are decided |
| [React](../engineering-standards/react.md) | No Change Required | Rules for state, effects, and contexts are defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** `ea21324`, reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-02 to JTBD-04, JTBD-06
- **Stories and criteria:** Prepares AC-02.4 to AC-02.6, AC-09.3 to AC-09.6, US-11, AC-12.3, AC-12.6, AC-14.2, AC-14.4, AC-14.7, AC-14.9, and AC-16.3
- **Requirements and rules:** FR-06, FR-08, NFR-03, NFR-04, BR-16, BR-17, INV-12, INV-13
- **Decisions:** UX-01 to UX-04, OQ-06, OQ-07, OQ-23, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **System design:** [Validation and state](../system-design/validation-and-state.md), [Data and calculations](../system-design/data-and-calculations.md), [Architecture](../system-design/architecture.md#dependency-rules)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T005](T005-financial-calculations.md): provides the calculations
- [T006](T006-input-validation.md): provides validation
- [T003](T003-design-foundation-and-themes.md): provides the storage helper

## Acceptance Criteria

- [x] **1.** Each documented action has exactly its documented effect, and leaves everything else unchanged.
- [x] **2.** Setting or resetting a simulated offer never changes an input or original result (INV-12).
- [x] **3.** Changing an input text clears the simulation; sending the same text does not.
- [x] **4.** A saved session is restored with every text as typed, including invalid values, the screen, and the simulated offer.
- [x] **5.** Damaged data and an unknown format version are discarded, home opens, and the notice is available.
- [x] **6.** With Session Storage blocked or full, the application works in memory, and the notice is raised once.
- [x] **7.** Discard removes the stored session and returns the complete initial state.
- [x] **8.** A result is absent whenever one of its inputs is missing or invalid, and is never zero or outdated (INV-13).
- [x] **9.** The same amount as original and simulated offer gives identical results, and a simulation equal to the original is not active, including 2000 and 2000.00.
- [x] **10.** Financial data is written only to Session Storage.
- [x] **11.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | A test for each action, including impossible actions, the mark "opened from the report", and Update report with an invalid earlier step | Unit |
| 2 | Compare state and results before and after. The original results stay the same objects | Unit, Component |
| 3 | Unit tests, also that opening and leaving a step keeps the simulation (AC-02.5) | Unit |
| 4 | Store, reload the provider, and compare, also for an untouched and an emptied simulated offer. A report or later step with an invalid earlier step opens that step | Component |
| 5 | Tests for broken text, wrong structure, and wrong version, also in Strict Mode. The stored data is gone afterwards | Component |
| 6 | Test with storage that is blocked from the start, and storage that becomes full later. The older session is removed. A dismissed notice does not return | Component |
| 7 | Inspect storage and state, also after a reload (AC-12.6) | Component |
| 8 | Test the hook with partial inputs for each result, also after a valid input becomes invalid | Component |
| 9 | Component tests of the hook, with the amounts of AC-14.1 | Component |
| 10 | Inspect both storages in the test | Component |
| 11 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** documentation and code at `ea21324`.
- **Main findings:**
  - The storage helper (T003), calculations (T005), and validation (T006) are in production. No session code exists yet.
  - Tried in a temporary copy: setting simple state in an effect after a failed save breaks a lint rule of the project. A reducer passes it.
  - Also tried: when a save fails because storage is full, the older session stays stored. A refresh would restore outdated figures.
  - The plan did not say which actions are possible on which screen, what happens to the mark "opened from the report", how damaged data is removed, or who remembers that a notice was dismissed.
  - The published application starts to include Zod with this task, about 25 kB compressed, because the provider needs it. T006 expected this in T008.
- **Changes made:** all steps; documentation impact, references, and verification. Scope and acceptance criteria are unchanged.
- **Decisions:** none needed. The refinements follow from the documented actions and workflow, TDR-04 ("no invalid step can be opened directly"), INV-13, and the promise of the notice itself.
- **Definition of Ready:** all applicable checks passed. D1 and D6: nothing is visible; [T008](T008-home-page-and-wizard-start.md) shows the notices. TR4: T006 is completed in production; its record is in [Rowan-habashy/ratecraft#10](https://github.com/Rowan-habashy/ratecraft/pull/10), which must be merged before implementation starts.
- **Remaining:** nothing.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW

**Started from:** Ready, branch `feat/T007-session-state` from `613d1a5`. `npm run check` passed with 230 tests before the first change.

**Summary:** the application holds one session, saves and restores it, and derives every result from it. No screen uses it yet, so nothing looks different.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `types/session.ts` | Created | Screens, session state, actions, and notices |
| `types/financial.ts` | Modified | Evaluation of an offer, and the results for every screen |
| `constants/wizard-steps.ts`, `constants/storage-keys.ts` | Created, modified | Order of the steps; key and format version of the session |
| `schemas/stored-session-schema.ts` | Created | Structure of a stored session |
| `schemas/input-schemas.ts` | Modified | Which schema belongs to which step |
| `context/session-reducer.ts` | Created | Every change of the session |
| `context/session-storage.ts` | Created | Reads and saves the session |
| `context/session-notices.ts` | Created | Shows each notice once |
| `context/session-context.ts`, `context/SessionProvider.tsx` | Created | Both contexts, restoring, and saving |
| `hooks/useSession.ts`, `hooks/useSessionDispatch.ts` | Created | Access to the two contexts |
| `hooks/useFinancialResults.ts` | Created | Original and simulated results |
| `main.tsx` | Modified | Adds the provider |
| `tests/unit/session-reducer.test.ts`, `tests/components/session.test.tsx` | Created | Tests |
| `tests/setup/storage-failures.ts` | Created | Blocked and full storage; the first was moved from `theme.test.tsx`, which now uses it |
| `tests/setup/render-app.tsx`, `tests/components/theme.test.tsx` | Modified | Provider, and the moved function |

**Decisions applied:** UX-01 to UX-04, OQ-06, OQ-07, OQ-09, OQ-23, OQ-24, TDR-04, TDR-05, TDR-06

**Choices within the plan**

- The notices are provided with the session, and dismissing with dispatch, so that there are still only two session contexts.
- Continue in step 3 opens the first invalid step if an earlier one is invalid. This should not occur, because no step opens after an invalid one.
- The reducer accepts a change of any field in any step. Each screen shows only its own fields.

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 | `session-reducer.test.ts`: every action on every screen, and the exact effect of each | Passed |
| 2 | Both files: inputs and original results stay the same objects (INV-12, AC-14.2) | Passed |
| 3 | `session-reducer.test.ts`: changed and equal text | Passed |
| 4 | `session.test.tsx`: unfinished step 2, report with a simulation, untouched and emptied simulated offer | Passed |
| 5 | `session.test.tsx`: ten kinds of damaged data, each also in Strict Mode | Passed |
| 6 | `session.test.tsx`: blocked from the start, and full later | Passed |
| 7 | `session.test.tsx`: storage and state after Discard and a reload | Passed |
| 8 | `session.test.tsx`: five kinds of missing or invalid input, and correction | Passed |
| 9 | `session.test.tsx`: four amounts as original and simulated offer; three ways to write 2000 | Passed |
| 10 | `session.test.tsx`: both storages and cookies | Passed |
| 11 | Confirmed at finalization | Not Executed |

**Tests added or updated:** 121 added.

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 351 tests, 0 failed |

**Further checks, outside the project**

- Sixteen deliberate mistakes in a temporary copy. The tests caught each one.
- 400,000 random actions: the report never opened with an invalid input, no step opened after an invalid one, a simulated offer never changed an input, the old state was never modified, and a stored copy was always restored exactly.

**Manual checks:** development build in the built-in browser on 2026-12-13, in Strict Mode. A stored report with invalid project hours opened step 2, with every text kept. Damaged data was removed. Local Storage stayed empty. No console errors, and the page looks the same.

**Not executed:** None, apart from criterion 11.

**Self-review:** one test passed without the provider in the application, and was replaced by one that needs it.

**Handoff checklist:** H1 to H3, H5 to H9, H11, and H12 passed. Not applicable: H4 (nothing is displayed) and H10 (no deviations).

**Limitations:** the published script grows from 81 kB to 121 kB compressed, because the provider needs Zod and Decimal.js from the start. Grooming expected 25 kB and did not count Decimal.js. Both are approved. T015 measures performance.

**For the reviewer:** start with `session-reducer.ts` beside the documented actions, and then `saveSession` and the provider. The riskiest parts are restoring and failed saves.

## Code Review Record

### 2026-12-13 — APPROVED

**Scope:** first review of the uncommitted work on `feat/T007-session-state`, based on `613d1a5`. The same session implemented it, so this review is not fully independent. No requirement, decision, or standard changed since grooming. No dependency or configuration changed.

**Files reviewed:** all files in the Implementation Record.

**Findings:** None.

**Considered, and not a finding:** in step 3 with an invalid earlier step, Continue opens that step, while the plan says only that the report does not open. No sequence of actions on the fields of each step leads there, and the result is safe. The Implementation Record names it.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Reducer read beside the documented actions and the workflow diagram; tests run | Every transition matches, and each impossible action changes nothing | Passed |
| 2, 3 | Code read; tests run | A simulation changes only its own text. Only different text clears it | Passed |
| 4 | Tests run; production build in a browser | A report with a simulation was kept exactly | Passed |
| 5 | Tests run; the browser check in the Implementation Record, not repeated | Damaged data is removed, home opens, and the notice is available | Passed |
| 6 | Tests run; production build in a browser with full and with blocked storage | The application works. With full storage, the older session is removed | Passed |
| 7 | Tests run | Nothing is left in state or storage | Passed |
| 8, 9 | Hook read; tests compared with the user stories and run | Absent results and simulations as documented, with the amounts of AC-14.1 | Passed |
| 10 | Tests run; production build in a browser | Local Storage, cookies, and page address stay empty of financial data | Passed |
| 11 | Finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 351 tests passed; build without warnings | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Storage that is really full, in the production build | The browser refused the save with its own error. The older session was gone afterwards, and the page worked | Passed |
| Every access to both storages fails, in the production build | No error. The page and the theme switch worked | Passed |
| Requests during loading | Only the three files of the application | Passed |
| 500 changes of an input, with saving and all results, in the test environment | Median 0.06 ms, slowest 1.8 ms. NFR-05 allows 100 ms | Passed |
| Imports compared with the dependency rules | All follow the arrows | Passed |

**Approval checklist:** A1 to A8, A11 to A14, and A16 passed. Not applicable: A9 and A10 (nothing is displayed), and A15 (no deviations).

**Approved deviations:** None.

**Remaining risks and limitations**

- Blocked storage was imitated by making each access fail, because the built-in browser does not open frames that really block it. A browser setting that blocks storage can be checked when [T008](T008-home-page-and-wizard-start.md) shows the notice.
- The published script grows by about 40 kB compressed. [T015](T015-release-verification.md) measures performance.

**Next action:** `finalize-task`.

## Finalization Record

### 2026-12-13 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#11](https://github.com/Rowan-habashy/ratecraft/pull/11), merged with the owner's approval on 2026-12-13 as `45d0b38`
**Preview:** <https://ratecraft-git-feat-t007-session-state-rowans-projects-7a8d847a.vercel.app>, commit `28c1246`: loads, all three theme settings, Inter, and 360 px correct. A stored session with an invalid input reopened at that step, and damaged data was removed
**Production:** <https://ratecraft-one.vercel.app>, deployment of `45d0b38` succeeded. It serves the same files as the reviewed build. The checks of the preview were repeated with the same results; no console errors
**Definition of Done:** all checks passed, except DOD-03 (no screen uses the session yet), which is not applicable
**Story status:** none changed. The stories that use the session need the screens of T008 to T013
**Follow-ups:** None. [T008](T008-home-page-and-wizard-start.md) shows the notices

### 2026-12-13 — READY_FOR_PR

**Review approval:** 2026-12-13, without findings. No file in `frontend/` changed after the review.

**Acceptance criteria:** 1 to 10 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 11 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 351 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** DOD-01, DOD-02, and DOD-04 to DOD-09 passed. Not applicable: DOD-03, because no screen uses the session yet.

**Documentation updated:** the task index. No other document needed a change.

**Related stories:** prepares US-02, US-09, US-11, US-12, US-14, and US-16. None is complete, because no screen uses the session yet.

**Branch:** `feat/T007-session-state`

**Approved limitations:** None.

**Still to verify:** pull request checks, preview, merge, and production
