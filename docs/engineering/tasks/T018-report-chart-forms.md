# T018 — Give each report chart its own form

**Status:** Planned

## What

Every chart of the report is made of horizontal bars, so they look alike and do not show how an offer turns into earnings.

**Expected outcome:** a donut, a waterfall, and a gauge show price, earnings, and target, and every chart has tooltips.

**In scope**

- Donut for the price, waterfall for the earnings, gauge for target achievement
- Better presentation of the comparison of price, offer, and minimum
- Tooltips on these charts
- The same charts in the PDF

**Out of scope**

- Charts of the simulator: [T019](T019-visual-simulator.md)
- New calculations: every value exists already

## Why

A form that suits its question is understood faster (US-19). A waterfall shows what commission and expenses take from an offer, which separate bars do not.

## How

1. Extend `helpers/chart-data.ts`: each waterfall step gets a start and an end as native numbers, taken from the exact running amounts. Names and amounts stay exact and formatted. Charts receive this data as props and calculate nothing.
2. Replace `CompositionChart` with a donut. Keep the legend with all amounts. Show the total in the center, or directly beside it if it does not fit. Do not draw parts of zero.
3. Replace `EarningsChart` with a waterfall with horizontal steps. Reuse the line above each bar from `HorizontalBars` (OQ-36), and show costs with a minus sign. The breakdown beside it keeps its wording.
4. Replace the meter in `TargetAchievement` with a gauge. Keep its role, name, and text for screen readers. The arc stops at both ends, as `getMeterFill` already does.
5. Keep the comparison as horizontal bars, with the emphasis of the Design System.
6. Build one small tooltip component for all charts, with the name and formatted amount from the chart data. It works with a pointer and a finger. The drawing stays hidden from screen readers and is no stop for the Tab key.
7. Keep one component for each chart, each tested alone. Do not build one configurable chart. Remove components and helpers that are no longer used.
8. Keep animation off (as in [T011](T011-report-charts.md)), so that the PDF captures finished charts.
9. Update the blocks of `ReportDocument`, and check the drawings, text, and fonts in a real PDF in Chrome, Firefox, and the engine of Safari. Round shapes have not been captured before.
10. Check the neighbors of the donut and waterfall with simulated color blindness. Record the size of the build before and after.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [User Stories](../../user-stories.md) | Update Required | US-19 is new |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-39 and OQ-40. OQ-37 is replaced |
| [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md) | Update Required | Chart forms |
| [Charts](../design-system/charts.md) | Update Required | Forms, marks, and tooltips |
| [Components](../design-system/components.md) | Update Required | Gauge and tooltip |
| [Report and simulator](../system-design/report-and-simulator.md) | Update Required | Forms of the charts |
| [Colors](../design-system/colors.md) | No Change Required | Existing tokens are enough |
| [Financial rules](../../PRDs/financial-rules.md), Engineering Standards | No Change Required | No value or rule changes |

**Approved changes made:** On 2026-12-14, from the owner's redesign brief and answers: OQ-39 and OQ-40, in the documents marked above.

**Source revision:** `6ea4f0b`, and the changes above.

## References

- **Roles and jobs:** ROLE-02, JTBD-04
- **Stories and criteria:** AC-19.5 to AC-19.9; AC-08.4, AC-13.2 to AC-13.7, AC-13.9, AC-15.2 to AC-15.12, AC-18.7
- **Requirements and rules:** FR-07, FR-09, NFR-05, NFR-06, BR-07, BR-09, BR-14, BR-16, INV-01, INV-02
- **Decisions:** OQ-15, OQ-35, OQ-36, OQ-39, OQ-40, [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md), [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md), [PDF export](../system-design/pdf-export.md)
- **Design System:** [Charts](../design-system/charts.md), [Components](../design-system/components.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Financial logic](../engineering-standards/code-quality.md#financial-logic)

## Dependencies

- [T017](T017-report-layout.md): gives the charts their final place and size

## Acceptance Criteria

- [ ] **1.** With the reference inputs, the donut has the three documented parts and the total. A part of $0.00 is only in the legend (AC-19.5).
- [ ] **2.** For $2,500.00, the waterfall ends at $2,050.00. For $200.00, it ends at −$20.00 on the negative side of the zero line. Each step starts where the last one ended (AC-19.6).
- [ ] **3.** The gauge shows 87.2%, 111.8%, and −1.1% as text, and its arc stays within its ends (AC-19.7).
- [ ] **4.** The comparison shows price, offer, and minimum on one scale from zero, and only price and minimum without an offer (AC-13.3, AC-08.4).
- [ ] **5.** A tooltip shows the name and exact amount with a pointer and a finger, and nothing is available only there (AC-19.8).
- [ ] **6.** Every chart has a title, a text summary, and all its values as text. No meaning depends on color, and shapes have at least 3:1 contrast in both themes (AC-13.7, AC-18.7).
- [ ] **7.** At the input limits, charts are readable without overlap at 360 px and with 200% text (AC-13.9).
- [ ] **8.** The PDF contains the new charts with the same values, always Light, within 10 seconds, and without a split or clipped block (AC-19.9).
- [ ] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Chart data, including zero parts; inspect the drawing | Unit, Component, Manual |
| 2 | Start and end of each step for $2,500.00, $200.00, and $222.22; inspect | Unit, Component, Manual |
| 3 | Text and arc for the documented offers | Component, Manual |
| 4 | Names and amounts in both forms of the report | Component, Manual |
| 5 | Pointer and touch on each chart; compare with the visible text | Component, Manual |
| 6 | Text test; screen reader; contrast and color blindness | Component, Manual |
| 7 | Smallest and largest inputs, both themes | Manual |
| 8 | Real exports in three browser engines, with typical and largest values | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

The test environment has no layout, so tests check data and text, and a browser shows whether the drawings are right. Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
