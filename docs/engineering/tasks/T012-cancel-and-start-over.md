# T012 — Add cancel and start over with confirmation

**Status:** Planned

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

- [ ] **1.** Cancel in each step opens a dialog that says all inputs will be discarded. While editing from the report, it also names the report (AC-12.1, AC-12.4).
- [ ] **2.** Declining or pressing Escape returns to the same step with nothing changed and focus restored (AC-12.2).
- [ ] **3.** Confirming removes inputs, results, simulation, and stored data, and opens home (AC-12.3). Start over does the same (AC-12.5).
- [ ] **4.** After discarding, a refresh or a new calculation shows no earlier value (AC-12.6).
- [ ] **5.** The theme choice remains after confirmation (AC-18.9).
- [ ] **6.** After a repeated unexpected error, the user can start over and reach a working home page.
- [ ] **7.** The dialog and button meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, with at least 4.5:1 contrast for the hover text.
- [ ] **8.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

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
