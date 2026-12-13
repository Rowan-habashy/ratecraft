# T011 — Add charts and target achievement to the report

**Status:** Planned

## What

Tables give exact values, but comparing them takes effort. The report still needs its visual summary.

**Expected outcome:** the report shows the approved charts and target achievement, correctly even for negative and extreme values.

**In scope**

- Price composition, price and offer comparison, and earnings charts
- Target achievement meter
- Text summary and table for every chart

**Out of scope**

- Charts of simulated results: not required
- Capturing charts in the PDF: [T014](T014-pdf-export.md)

## Why

Freelancers should understand an offer at a glance (US-13). Honest scales and text equivalents keep the charts accurate and accessible.

## How

1. Create chart data from results outside the chart components. Values become native numbers only for bar lengths; labels use the formatted exact values.
2. Build the forms in [Charts](../design-system/charts.md) and [Report and simulator](../system-design/report-and-simulator.md) with Recharts and chart tokens, following the settings confirmed by [T004](T004-verify-pdf-capture.md).
3. Give every chart a title, short text summary, visible values, and a table. Reuse the existing breakdown table where it already shows the same values.
4. Show negative net earnings on the other side of the zero line.
5. Build the meter so that its bar stops at 0% and 100%, while the text shows the true percentage.
6. In a pricing-only report, show two bars in the comparison, and no earnings chart or meter.
7. Keep chart data stable while results are unchanged. Add memoization to a chart only if profiling shows a need.
8. Provide a setting without animation for export, and follow the device setting for reduced motion.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Charts](../design-system/charts.md) | No Change Required | Forms, colors, and labels are defined |
| [Report and simulator](../system-design/report-and-simulator.md) | No Change Required | Data for each chart is defined |
| [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md) | No Change Required | The library is decided |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-04
- **Stories and criteria:** US-13: AC-13.1 to AC-13.7 and AC-13.9; AC-08.2, AC-08.4
- **Requirements and rules:** FR-07, NFR-05, NFR-06, BR-14, INV-08
- **Decisions:** OQ-15, [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md)
- **Design System:** [Charts](../design-system/charts.md), [Colors](../design-system/colors.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md)

## Dependencies

- [T010](T010-financial-report.md): provides the report sections and results
- [T004](T004-verify-pdf-capture.md): confirms which chart styles can be captured

## Acceptance Criteria

- [ ] **1.** A report with an offer of $2,500.00 contains everything listed in AC-13.1, and a pricing-only report everything in AC-08.2.
- [ ] **2.** The text equivalents contain the documented values for composition, comparison, and earnings (AC-13.2 to AC-13.4), and the comparison starts at zero.
- [ ] **3.** With an offer of $200.00, −$20.00 appears on the negative side of a zero line (AC-13.5).
- [ ] **4.** Target achievement shows 87.2%, 99.9%, 100.0%, 111.8%, and −1.1% for the documented offers, and the bar stays within its ends (AC-13.6).
- [ ] **5.** A pricing-only comparison contains only estimated price and minimum acceptable offer (AC-08.4).
- [ ] **6.** Every chart value is available as text, and no meaning depends on color (AC-13.7).
- [ ] **7.** Values at the input limits remain readable without overlap or clipping (AC-13.9).
- [ ] **8.** Charts meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [ ] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Check each section by name | Component |
| 2 | Read the tables; inspect the rendered chart | Component, Manual |
| 3 | Text test; inspect the rendered chart | Component, Manual |
| 4 | One test for each value; visual check | Component, Manual |
| 5 | Text test | Component |
| 6 | Text test; view without color; screen reader check | Component, Manual |
| 7 | Largest and smallest inputs, at 360 px and desktop | Manual |
| 8 | Visual and keyboard check | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
