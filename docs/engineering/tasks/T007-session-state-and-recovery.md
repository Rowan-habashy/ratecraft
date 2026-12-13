# T007 — Implement session state, results, and recovery

**Status:** Planned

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

1. Define the session types from [Data and calculations](../system-design/data-and-calculations.md). Represent a simulated offer that was never changed separately from one that the user emptied, because the simulator treats them differently.
2. Implement the reducer with exactly the actions in [Validation and state](../system-design/validation-and-state.md). It is pure and does not calculate money. An impossible transition leaves the state unchanged.
3. Clear the simulated offer only when an input text really changes.
4. Provide state and dispatch through separate contexts (OQ-23), read through hooks.
5. Save after each change and restore once at the start, through the storage helper. Check stored text with a stored-session schema and format version. Invalid field values are normal; a damaged structure is discarded.
6. After restoring a report, open it only if all inputs are valid. Otherwise open the first invalid step.
7. Expose the two notices as part of the provider: session could not be restored, and progress will not survive a refresh. Storage failures never interrupt the user.
8. Build the results hook: validate, call the financial helpers, and return results with their absence where inputs are missing. Decide here whether a simulation is active (BR-17), comparing numbers. Reuse results until an input changes.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Validation and state](../system-design/validation-and-state.md) | No Change Required | Actions and lifecycle are defined |
| [Session behavior](../../PRDs/workflows-and-report.md#session-behavior) | No Change Required | Behavior is defined |
| [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md) | No Change Required | Structure and storage are decided |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-02 to JTBD-04, JTBD-06
- **Stories and criteria:** Prepares AC-02.5, US-11, AC-12.3, AC-12.6, AC-14.2, AC-14.4, AC-14.7, AC-14.9, and AC-16.3
- **Requirements and rules:** FR-06, FR-08, NFR-03, NFR-04, BR-16, BR-17, INV-12, INV-13
- **Decisions:** UX-01 to UX-04, OQ-06, OQ-07, OQ-23, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **System design:** [Validation and state](../system-design/validation-and-state.md), [Data and calculations](../system-design/data-and-calculations.md), [Architecture](../system-design/architecture.md#dependency-rules)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T005](T005-financial-calculations.md): provides the calculations
- [T006](T006-input-validation.md): provides validation
- [T003](T003-design-foundation-and-themes.md): provides the storage helper

## Acceptance Criteria

- [ ] **1.** Each documented action has exactly its documented effect, and leaves everything else unchanged.
- [ ] **2.** Setting or resetting a simulated offer never changes an input or original result (INV-12).
- [ ] **3.** Changing an input text clears the simulation; sending the same text does not.
- [ ] **4.** A saved session is restored with every text as typed, including invalid values, the screen, and the simulated offer.
- [ ] **5.** Damaged data and an unknown format version are discarded, home opens, and the notice is available.
- [ ] **6.** With Session Storage blocked or full, the application works in memory, and the notice is raised once.
- [ ] **7.** Discard removes the stored session and returns the complete initial state.
- [ ] **8.** A result is absent whenever one of its inputs is missing or invalid, and is never zero or outdated (INV-13).
- [ ] **9.** The same amount as original and simulated offer gives identical results, and a simulation equal to the original is not active, including 2000 and 2000.00.
- [ ] **10.** Financial data is written only to Session Storage.
- [ ] **11.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | A test for each action, including impossible transitions | Unit |
| 2 | Compare state and results before and after | Unit, Component |
| 3 | Unit tests | Unit |
| 4 | Store, reload the provider, and compare | Component |
| 5 | Tests for broken text, wrong structure, and wrong version | Component |
| 6 | Test with storage that fails | Component |
| 7 | Inspect storage and state | Component |
| 8 | Test the hook with partial inputs for each result | Component |
| 9 | Component tests of the hook | Component |
| 10 | Inspect both storages in the test | Component |
| 11 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
