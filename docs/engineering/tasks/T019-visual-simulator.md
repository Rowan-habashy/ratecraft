# T019 — Make the simulator visual and interactive

**Status:** Planned

## What

The simulator accepts one typed amount at a time. Finding a good counteroffer takes many tries, and the difference from the original must be read from two long lists.

**Expected outcome:** a freelancer moves a slider and sees at once how earnings, target, and recommendation change beside the original offer.

**In scope**

- Slider beside the existing field
- Bars comparing original and simulated
- Line chart of hourly earnings by offer
- Clearer separation of original and simulated
- The same content in the PDF

**Out of scope**

- Simulating anything other than the offer (OQ-06)
- Simulated values in the charts of the report (OQ-41)
- Saving or comparing several simulations

## Why

Negotiating is choosing between amounts (US-20). Seeing where an offer meets the target makes that choice clear, and the original must stay beyond doubt (UX-04).

## How

1. Add a function in `helpers/` for the [slider range](../../PRDs/workflows-and-report.md#slider-range), with Decimal.js and 100% branch coverage.
2. Add the slider in `components/ui/` with the slider of `radix-ui`, which is already installed. Style it with tokens as in [Components](../design-system/components.md).
3. Connect it in `Simulator`. It shows the current simulated offer and sends the existing "simulated-offer-changed" action, so there is no second state. The field keeps the exact typed amount. A typed amount is never rounded to a step.
4. Add a function in `helpers/chart-data.ts` that evaluates the offers of the line with the existing offer function. Calculate the line only when the inputs or its range change, not for each move of the slider.
5. Build two chart components in `components/simulator/`: paired bars for the offer and net project earnings, and the line with its marks. Reuse the bars and tooltip of [T018](T018-report-chart-forms.md). Effective hourly earnings have another scale, so they are in the line chart and not in the bars.
6. Show the line chart when there is an original offer or an active simulation. Show the bars only when both exist (BR-16). If the minimum acceptable offer is higher than any valid offer, leave out its mark and say so in text.
7. Present simulated and original results as decided in the Design System: Information Tint, dashed edge, and "Simulated" in text. Put the most important differences first, and keep the recommendation of both.
8. Announce the outcome to screen readers after the slider rests, not for every step.
9. Make sure that the charts of the report are not rendered again while the slider moves. Measure first. Add memoization only where the measurement shows a need.
10. Divide the simulator in `ReportDocument` into several blocks. Today, it fills a page up to 21 px. Keep the label "Simulated" on each block that needs it.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [User Stories](../../user-stories.md) | Update Required | US-20 is new |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-39 to OQ-42 |
| [Workflows and report](../../PRDs/workflows-and-report.md) | Update Required | Slider range and content of report and PDF |
| [Report and simulator](../system-design/report-and-simulator.md) | Update Required | Slider, line, and paired bars |
| [Charts](../design-system/charts.md), [Components](../design-system/components.md) | Update Required | Line, paired bars, and slider |
| [PDF export](../system-design/pdf-export.md) | Update Required | Several blocks for the simulator |
| [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md) | No Change Required | No new dependency or state |
| [Financial rules](../../PRDs/financial-rules.md), Engineering Standards | No Change Required | The same rules apply to every offer (BR-17) |

**Approved changes made:** On 2026-12-14, from the owner's redesign brief and answers: OQ-39 to OQ-42, in the documents marked above.

**Source revision:** `6ea4f0b`, and the changes above.

## References

- **Roles and jobs:** ROLE-02, JTBD-05, JTBD-06
- **Stories and criteria:** AC-20.1 to AC-20.10; AC-14.1 to AC-14.9, AC-15.3, AC-15.4, AC-15.7, AC-17.5
- **Requirements and rules:** FR-08, FR-09, NFR-05, NFR-06, BR-08 to BR-14, BR-16, BR-17, INV-09, INV-12, INV-13
- **Decisions:** UX-04, OQ-06, OQ-39 to OQ-42, [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md), [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md#negotiation-simulator), [PDF export](../system-design/pdf-export.md)
- **Design System:** [Charts](../design-system/charts.md), [Components](../design-system/components.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Financial logic](../engineering-standards/code-quality.md#financial-logic), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T018](T018-report-chart-forms.md): provides tooltip and chart parts to reuse, and the form of the report that the simulator belongs to

## Acceptance Criteria

- [ ] **1.** With the reference inputs and $2,000.00, the slider goes from $0.01 to $3,700.00 in steps of $10.00 (AC-20.1). Smallest and largest inputs give a usable range.
- [ ] **2.** Moving to $2,400.00 and typing it give the same results. $2,259.26 is evaluated exactly (AC-20.2), and so is $5,000.00, with the handle at the end (AC-20.3).
- [ ] **3.** The slider works with arrow keys, Home, End, and touch, and is read as an amount in dollars (AC-20.4).
- [ ] **4.** With an empty or invalid field, there is no simulated result or mark (AC-20.5), and Reset works as before (AC-14.4).
- [ ] **5.** The bars show offer and net project earnings of both, labeled in text (AC-20.6). The line chart has all marks with the documented amounts (AC-20.7).
- [ ] **6.** While the slider moves, the rest of the report does not change, and the simulator follows within 100 ms (AC-20.8).
- [ ] **7.** A pricing-only report follows AC-20.9.
- [ ] **8.** The PDF follows AC-20.10. At the input limits, no block is split or clipped (AC-15.7).
- [ ] **9.** Charts and slider meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, at 360 px and with 200% text, also with a negative result.
- [ ] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Range for the reference, smallest, and largest amounts, and one cent around each boundary | Unit, Component |
| 2 | Compare both ways of entering; typed amounts between and beyond steps | Component |
| 3 | Each key; screen reader; touch at 360 px | Component, Manual |
| 4 | Empty, "abc", 0, and Reset, with and without an offer | Component |
| 5 | Chart data and text; inspect the drawing | Unit, Component, Manual |
| 6 | Compare the report before and during; performance recording of the production build | Component, Manual |
| 7 | Empty and active simulation | Component |
| 8 | Exports with and without simulation and offer, typical and largest values; measure the blocks | Component, Manual |
| 9 | Both themes, 200% text, offers below break-even | Manual |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

**Blocking:** None.

**Non-blocking:** How many points the line needs for smooth tooltips is decided during grooming, from a measurement.
