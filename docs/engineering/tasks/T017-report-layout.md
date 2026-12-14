# T017 — Arrange the report as a dashboard

**Status:** Planned

## What

The report is complete, but it opens with the inputs, is narrow, and gives every section the same weight. The answer to "should I take this offer?" is far down the page.

**Expected outcome:** the key figures and the recommendation are the first thing a freelancer sees, at every screen size.

**In scope**

- Page width, order of sections, and two columns
- Emphasis on the minimum acceptable offer and the recommendation
- "Edit inputs" beside the title
- The same order in the PDF

**Out of scope**

- New chart forms, gauge, and tooltips: [T018](T018-report-chart-forms.md)
- Changes inside the simulator: [T019](T019-visual-simulator.md)
- Figures, formulas, and texts of the results

## Why

A freelancer should understand an offer at a glance (US-19). The layout comes first, because the charts are then built for their final size.

## How

1. Add a content width of 1280 px as a token, and use it for the report and for the header above it. Other pages keep 1120 px.
2. Arrange `ReportPage` as decided in OQ-38: title and actions, summary cards, recommendation, price and comparison, earnings and target achievement, simulator, hourly rate and inputs. Keep each breakdown with its chart. Change the order in the document itself, never only with CSS.
3. Add the emphasized variant to `components/ui/key-amount.tsx`, as defined in [Components](../design-system/components.md), and use it only for the minimum acceptable offer. The four figures stay the same (OQ-26).
4. Give the recommendation the full width below the cards, with its status icon and title more prominent. Its texts and rules stay the same.
5. Add "Edit inputs" as a secondary button. It uses the existing action that opens step 1 from the report. "Export PDF" stays the main action and comes first. The edit buttons of each group stay in the inputs section.
6. In a pricing-only report, leave out the recommendation, earnings, and target achievement as today. Check that no empty column remains.
7. Put the blocks of `ReportDocument` in the same order. Measure that each still fits on a page with the largest values.
8. Check the known problem with $100,000,000.00 in "Your inputs" at 1024 px with 200% text, because the inputs get a new place.
9. Use existing spacing, type, and icon tokens. Add no state, effect, or hook: the page only arranges components.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [User Stories](../../user-stories.md) | Update Required | US-19 is new |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-38 and OQ-43 |
| [Typography and layout](../design-system/typography-and-layout.md) | Update Required | Width of the report |
| [Components](../design-system/components.md) | Update Required | Emphasized key amount |
| [PDF export](../system-design/pdf-export.md) | Update Required | Order of the blocks |
| [Financial rules](../../PRDs/financial-rules.md), Engineering Standards | No Change Required | No value or rule changes |

**Approved changes made:** On 2026-12-14, from the owner's redesign brief and answers: OQ-38 and OQ-43, in the documents marked above.

**Source revision:** `6ea4f0b`, and the changes above.

## References

- **Roles and jobs:** ROLE-02, JTBD-04
- **Stories and criteria:** AC-19.1 to AC-19.4; AC-08.2, AC-08.3, AC-13.1, AC-13.9, AC-15.7, AC-15.8
- **Requirements and rules:** FR-07, FR-09, NFR-06, BR-16
- **Decisions:** OQ-26, OQ-32, OQ-34, OQ-38, OQ-43
- **System design:** [PDF export](../system-design/pdf-export.md)
- **Design System:** [Typography and layout](../design-system/typography-and-layout.md), [Components](../design-system/components.md)
- **Engineering Standards:** [React](../engineering-standards/react.md)

## Dependencies

- [T014](T014-pdf-export.md): provides the PDF, which must keep the same order. Completed

## Acceptance Criteria

- [ ] **1.** The summary cards come first and the recommendation second, for the eye, the keyboard, and a screen reader (AC-19.1).
- [ ] **2.** Only the minimum acceptable offer is emphasized, also recognizable without color (AC-19.2).
- [ ] **3.** At 1280 px, charts are in two columns. At 360 px, there is one column without sideways scrolling, with 100% and 200% text (AC-19.3).
- [ ] **4.** "Export PDF", "Edit inputs", and "Start over" are beside the title, and full width on a phone. "Edit inputs" opens step 1 with all inputs kept (AC-19.4).
- [ ] **5.** A pricing-only report has no empty place and no figure that needs an offer (AC-08.3).
- [ ] **6.** The PDF has the same order. At the input limits, nothing is clipped, split, or missing (AC-15.7), and a phone gives the same layout as a desktop (AC-15.8).
- [ ] **7.** Every figure, text, and recommendation is the same as before.
- [ ] **8.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Order of headings and controls | Component, Manual |
| 2 | One emphasized card; view in gray | Component, Manual |
| 3 | 360, 640, 1024, 1280, and 1600 px, both themes, 200% text | Manual |
| 4 | Open step 1, return, and compare inputs | Component, Manual |
| 5 | Check sections by name | Component |
| 6 | Export with typical and largest values, from 360 and 1280 px; measure the blocks | Manual |
| 7 | Existing tests pass without changed amounts | Component |
| 8 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
