# T012 — Add cancel and start over with confirmation

**Status:** Blocked

## What

Users need a way to leave or begin again, without losing work by accident or leaving financial data behind.

**Expected outcome:** Cancel and Start over always ask first, and after confirmation nothing remains except the theme choice.

**In scope**

- Confirmation dialog and Destructive button
- Cancel in every wizard step, including while editing
- Start over in the report and in the error boundary

**Out of scope**

- Undoing a single edit: not chosen (OQ-07)

## Why

It protects against accidental loss (UX-01) and lets a freelancer clear private figures from a shared device (JTBD-07).

## How

1. Add the dialog and Destructive button variant from shadcn/ui, adapted to tokens. The hover color follows the decision in OQ-28.
2. Build one confirmation component. Its text states what will be lost: all inputs, or also the report when a step was opened from it.
3. Focus the safe action first, hold focus in the dialog, return it on close, and treat Escape as declining.
4. Send the existing Discard action once on confirmation. It already clears state and stored data ([T007](T007-session-state-and-recovery.md)).
5. Place Cancel in the wizard frame and "Start over" in the report. Ask even when nothing was entered (DD-05).
6. Add Start over, with the same confirmation, to the error boundary for a repeated failure ([TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)). It removes the stored session through a function from `context/` and reloads.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Colors](../design-system/colors.md) | Blocked — Requires Clarification or Approval | The hover text of a Destructive button needs a color that no token provides (OQ-28) |
| [Session behavior](../../PRDs/workflows-and-report.md#session-behavior) | No Change Required | Behavior is defined |

**Approved changes made:** On 2026-12-13: OQ-28 recorded as open in the decisions and the design decisions.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-07
- **Stories and criteria:** US-12; AC-18.9
- **Requirements:** FR-06, NFR-04, NFR-06
- **Decisions:** UX-01, OQ-07, OQ-28 (open), DD-05, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **Design System:** [Components](../design-system/components.md), [Colors](../design-system/colors.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [Reliability and security](../engineering-standards/reliability-and-security.md)

## Dependencies

- [T010](T010-financial-report.md): provides the report and editing, where both actions also apply
- Blocking decision: OQ-28, the text color of a Destructive button on hover.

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

**Blocking:** **OQ-28:** What color is the text of a Destructive button on hover? The Design System asks for Surface color in Light and Background color in Dark, but also forbids components from checking the theme. *Option A, recommended:* add a Destructive Foreground token with these existing values (`#FFFFFF` and `#101918`). *Option B:* use Primary Foreground, which avoids a new token but uses it for another purpose and needs a contrast check. *Option C:* define another hover style. The product owner decides.

**Non-blocking:** None.
