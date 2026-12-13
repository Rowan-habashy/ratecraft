# T013 — Build the negotiation simulator

**Status:** Planned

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

- [ ] **1.** With an original offer of $2,000.00, simulating $2,400.00 shows $1,960.00, $49.00, 106.9%, and *Consider accepting* (AC-14.1).
- [ ] **2.** During that simulation, every original input, result, chart value, and recommendation is unchanged (AC-14.2), and simulated values are labeled in text beside them (AC-14.3).
- [ ] **3.** Reset returns to the original offer, or to empty (AC-14.4), and only the offer can be changed (AC-14.5).
- [ ] **4.** A pricing-only report starts with an empty simulator. $2,400.00 gives results without a comparison, and the report stays pricing-only (AC-14.6).
- [ ] **5.** The same amount gives identical results as customer offer and as simulated offer (AC-14.7), and an amount equal to the original is not active (AC-14.9).
- [ ] **6.** 0 and "abc" show an error and no simulated results, with original results visible (AC-14.8).
- [ ] **7.** Changing a wizard value resets the simulation; opening a step without a change keeps it (AC-02.5).
- [ ] **8.** Refreshing with an active simulation at $2,400.00 restores the same report and simulation (AC-11.2). Changing the theme changes no input, result, or simulation (AC-18.6).
- [ ] **9.** The simulator meets the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [ ] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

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
