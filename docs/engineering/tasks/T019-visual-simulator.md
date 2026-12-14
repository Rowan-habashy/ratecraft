# T019 — Make the simulator visual and interactive

**Status:** In Progress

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

- [x] **1.** With the reference inputs and $2,000.00, the slider goes from $0.01 to $3,700.00 in steps of $10.00 (AC-20.1). Smallest and largest inputs give a usable range.
- [x] **2.** Moving to $2,400.00 and typing it give the same results. $2,259.26 is evaluated exactly (AC-20.2), and so is $5,000.00, with the handle at the end (AC-20.3).
- [x] **3.** The slider works with arrow keys, Home, End, and touch, and is read as an amount in dollars (AC-20.4).
- [x] **4.** With an empty or invalid field, there is no simulated result or mark (AC-20.5), and Reset works as before (AC-14.4).
- [x] **5.** The bars show offer and net project earnings of both, labeled in text (AC-20.6). The line chart has all marks with the documented amounts (AC-20.7).
- [x] **6.** While the slider moves, the rest of the report does not change, and the simulator follows within 100 ms (AC-20.8).
- [x] **7.** A pricing-only report follows AC-20.9.
- [x] **8.** The PDF follows AC-20.10. At the input limits, no block is split or clipped (AC-15.7).
- [x] **9.** Charts and slider meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, at 360 px and with 200% text, also with a negative result.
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

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** Planned, branch `feat/T019-visual-simulator` from the branch of T018, which was approved and in an open pull request but not merged. The owner asked to start directly, so there was no separate grooming, and the rule that a predecessor must be Completed was not met. The plan matched the code, and no blocking question was open. Baseline: 569 tests passed.

**Summary:** The simulator has a slider beside its field, a line of hourly earnings by offer, and bars that compare the original and simulated offer. Both charts are in the PDF. No formula, limit, or recommendation rule changed.

**Details decided during the work**

- The open question about the points of the line: at most 201, at round amounts. Minimum, original, and simulated offer are added as exact points, so that each has its own tooltip.
- Target and minimum are a dashed and a dotted line, the original offer is a circle, and the simulated one a diamond. Recorded in [Charts](../design-system/charts.md), with the height of 240 px in [Typography and layout](../design-system/typography-and-layout.md).
- The recommendation comes first in both result columns, followed by target achievement and the amounts.
- Without an active simulation, the explanation takes the place of the comparison, so that the line keeps its size.
- Without an original offer, the range of the slider depends on price and minimum only.
- In the PDF, the simulator is two blocks: charts, and results. Without an active simulation, its section has only the line.
- A pricing-only report has no amount before the first move. The slider then says "No amount yet".

**Found and corrected while building:** the slider adds a hidden field to its form, which stopped Enter in the amount field, so it is outside the form; the line had a double point with steps of one cent; long amounts left their card with 200% text. CR-001 of T018 is resolved: `TooltipCard` is no longer exported.

**Measured (step 9):** production build, processor slowed 4 times, a drag over most of the range. Before: every move also redrew the four charts of the report, median 39 to 42 ms, at most 157 ms. With `React.memo` on these charts: no change in any other section, median 9 to 10 ms, at most 80 ms.

| Criterion | Result | Status |
| --- | --- | --- |
| 1 (AC-20.1) | Range, steps, and one cent around the boundaries tested, from $0.02 to $100,000,000.00 | Passed |
| 2 (AC-20.2, AC-20.3) | Slider and field give the same results; $2,259.26 and $5,000.00 tested exactly | Passed |
| 3 (AC-20.4) | Arrows, Home, and End tested; dragged with mouse and emulated touch. The amount is given to screen readers as text, such as "$2,400.00". Screen reader not used | Passed |
| 4 (AC-20.5, AC-14.4) | Empty, "abc", 0, and Reset tested, with an offer; empty without one | Passed |
| 5 (AC-20.6, AC-20.7) | Data, text, and drawn marks tested; viewed in both themes | Passed |
| 6 (AC-20.8) | No change in other sections, tested and measured. At most 80 ms with the slowed processor. The slider stays in place while results appear and disappear | Passed |
| 7 (AC-20.9) | Tested without and with a simulated amount | Passed |
| 8 (AC-20.10, AC-15.7) | 8 reports in Chrome and 11 in Firefox 150, at most 2.6 s; reports with and without simulation viewed. 600 extreme reports measured, at normal and 200% text: tallest block 1,018 of 1,066 px | Passed |
| 9 | Both themes at 360, 1024, and 1280 px, and with 200% text; smallest and largest amounts, and losses: no sideways scrolling. Tooltips stay inside the window. The charts are not a stop for the Tab key | Passed |
| 10 | Belongs to finalization | Not Executed |

**Checks:** `npm --prefix frontend run check` exit 0 with 625 tests. `npm --prefix frontend audit`: 0 vulnerabilities. Of nine deliberate mistakes, seven were found at once. One showed a limit that was not needed, which was removed; for the other, a test was added.

**Changed after some checks:** amounts below the slider and in one explanation became smaller with very large text, and the unneeded limit was removed. The automated checks, a drag, the largest amounts at 360 px with 200% text, and one export were repeated.

**Size of the main file:** 273 KB before and 292 KB after, compressed. No dependency was added.

**Not executed:** Safari and its engine, a screen reader, and a real phone. They belong to [T015](T015-release-verification.md).

**Known limitations**

- When the target is far higher than any valid offer can reach, the line is almost flat at the bottom, because the target sets the scale. The amounts below the chart remain exact.
- A finger that starts to scroll on the slider moves its handle. Reset brings the original offer back.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** first review of the uncommitted changes on `feat/T019-visual-simulator`, compared with `b5ef17f`. The same session implemented and reviewed the task, so the review is not fully independent.

**Files reviewed:** 20 source files, 6 test files, 1 configuration file, and 4 documents.

**Findings:** None. CR-001 of [T018](T018-report-chart-forms.md) is resolved: `TooltipCard` is no longer exported.

**Acceptance criteria**

| Criterion | Method and actual result | Status |
| --- | --- | --- |
| 1 (AC-20.1) | Tests read. A second project: 1.5 × $1,234.56 gives an end of $1,900.00 with steps of $10.00, as calculated by hand | Passed |
| 2 (AC-20.2, AC-20.3) | Tests read. $1,370.00 and $0.01 typed within the range, and $5,000.00 beyond it, with the handle at the end | Passed |
| 3 (AC-20.4) | Real keys in Chrome: Tab reaches the slider after the field; arrows, Home, and End give the expected amounts, with the same amount for a screen reader. Touch: result of the implementation | Passed |
| 4 (AC-20.5, AC-14.4) | Empty, "abc", 0, and the original amount: no simulated value, with the right message. Reset restores the original offer | Passed |
| 5 (AC-20.6, AC-20.7) | Legend, bars, and text summary agree with each other and with the amounts calculated by hand | Passed |
| 6 (AC-20.8) | The content of all other sections was identical before and after the whole sequence. Drag repeated on the final build: median 10 ms, at most 68 ms | Passed |
| 7 (AC-20.9) | No chart without an amount; after one arrow key, the line without an original offer and no comparison | Passed |
| 8 (AC-20.10, AC-15.7) | Tests read; files of Chrome and Firefox and the measurements of the implementation | Passed |
| 9 | Pictures of the implementation in both themes, at 360 and 1280 px and with 200% text | Passed |
| 10 | Belongs to finalization | Not Executed |

**Independent verification**

| Check | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 625 tests | Passed |
| A project with 13.5% commission, 23.5 hours, and an offer of $1,234.56, calculated with exact fractions outside the application | Target $38.95, minimum $1,147.99, net earnings $990.12, $42.13 an hour, and 108.1%. Simulated $1,370.00: $1,107.28, $47.12, and 120.9%. All as shown | Passed |
| Refresh with an active simulation | The amount of the slider is restored | Passed |
| Requests and console | Only the own host, no errors | Passed |
| Safari itself, a screen reader, and a real phone | Covered by [T015](T015-release-verification.md) | Not Executed |

**Approval checklist:** A1 to A16 passed, with the limits above.

**Approved deviations:** start while Planned and before T018 was Completed, as the owner asked. T018 is now merged and live.

**Remaining risks and limitations:** those of the Implementation Record.

**Next action:** `finalize-task`.

## Finalization Record

### 2026-12-14 — READY_FOR_PR

**Approval:** the review above covers the same application files. Only this task file changed afterwards.
**Checks:** the full local check of the review applies to exactly these files.
**Acceptance criteria:** 1 to 9 passed. 10 follows after production is verified.
**Documentation:** Design System updated with the line chart. The other documents already describe this behavior.
**Story status:** US-20 stays "Not implemented" until production is verified.
