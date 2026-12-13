# T011 — Add charts and target achievement to the report

**Status:** Completed

## What

The report gives exact values, but comparing them takes effort. It still needs its visual summary.

**Expected outcome:** the report shows the approved charts and target achievement, correctly even for negative and extreme values.

**In scope**

- Price composition, price and offer comparison, and earnings charts
- Target achievement meter
- Title, text summary, and text values for every chart

**Out of scope**

- Charts of simulated results: not required
- Capturing charts in the PDF: [T014](T014-pdf-export.md)
- Tooltips and animation: see steps 4 and 8

## Why

Freelancers should understand an offer at a glance (US-13). Honest scales and text equivalents keep the charts accurate and accessible.

## How

1. Add a helper in `helpers/` that turns the existing results into chart data: name, color token, formatted value, and a native number for the bar length. Charts receive this data as props. They contain no calculation, and labels never come from the native number.
2. Build three chart components in `components/report/` with Recharts, following [Charts](../design-system/charts.md), [Report and simulator](../system-design/report-and-simulator.md), and the example of [T004](T004-verify-pdf-capture.md). Share the parts that are the same, such as the line above a bar. Do not build one configurable chart for all forms.
3. Place each chart in the existing section of `ReportPage` that shows the same values: composition in "Project price", comparison in "Price, offer, and minimum", and earnings in "Earnings from this offer". These breakdowns are the table of the chart, so no second table is added.
4. Put the name and value on a line directly above each bar (OQ-36). In the stacked bar, the legend shows the name and value of each part, in the order of the parts. There are no tooltips (OQ-37), and the drawing is not a stop for the Tab key.
5. Give each chart a title and a short text summary for screen readers. Hide the drawing itself from them, so that they do not read the values twice.
6. In the earnings chart, show commission, project expenses, and net earnings as horizontal bars from a visible zero line (OQ-35). Costs are positive amounts, as in the breakdown. Only net earnings can be negative, and then their bar is on the other side of the line. An amount of zero has no bar, but its name and value stay.
7. Use one scale per chart that always includes zero. Shorten large values on the axis only, with a small formatting function. Choose few axis values, so that they do not touch at 360 px.
8. Draw the charts without animation. The Design System allows animation but does not require it. This also covers reduced motion and the PDF.
9. Add a "Target achievement" section between the earnings and the recommendation, with the meter described in [Components](../design-system/components.md). Its bar stops at 0% and 100%. The text, also for screen readers, is the true percentage from the existing result and formatting function.
10. In a pricing-only report, show two bars in the comparison, and no earnings chart or target achievement. Decide this from whether offer results exist.
11. Let bar spacing grow with the text size of the browser, so that nothing overlaps at 200%. Add memoization only if profiling shows a need.
12. Compare the size of the build before and after, and record it. Recharts is used on the page for the first time.

Calculations, session, and validation do not change.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [User Stories](../../user-stories.md) | Update Required | AC-13.5 said "below a zero line", which means vertical bars (OQ-35) |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-35 to OQ-37 |
| [Charts](../design-system/charts.md) | Update Required | A value beside its bar does not fit at 360 px (OQ-36), and tooltips only repeated visible values (OQ-37) |
| [Report and simulator](../system-design/report-and-simulator.md) | Update Required | Direction of the earnings bars (OQ-35) |
| [Design principles and decisions](../design-system/principles-and-decisions.md) | Update Required | List of approvals |
| [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md) | No Change Required | The library and forms are decided, and it does not name a direction |
| [Components](../design-system/components.md), [Colors](../design-system/colors.md) | No Change Required | The meter and chart colors are defined |
| [Financial rules](../../PRDs/financial-rules.md), Engineering Standards | No Change Required | Every value exists already, and no rule changes |

**Approved changes made:** On 2026-12-14: OQ-35, OQ-36, and OQ-37, in the five documents marked above.

**Source revision:** `c6cd64d`, which contains the report of [T010](T010-financial-report.md), and the changes above.

## References

- **Roles and jobs:** ROLE-02, JTBD-04
- **Stories and criteria:** US-13: AC-13.1 to AC-13.7 and AC-13.9; AC-08.2, AC-08.4
- **Requirements and rules:** FR-07, NFR-05, NFR-06, BR-14, BR-16, INV-08
- **Decisions:** OQ-15, OQ-35, OQ-36, OQ-37, [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md)
- **Design System:** [Charts](../design-system/charts.md), [Colors](../design-system/colors.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Financial logic](../engineering-standards/code-quality.md#financial-logic)

## Dependencies

- [T010](T010-financial-report.md): provides the report sections and results. It must be merged and completed first
- [T004](T004-verify-pdf-capture.md): confirms which chart styles can be captured. Completed

## Acceptance Criteria

- [x] **1.** A report with an offer of $2,500.00 contains everything listed in AC-13.1, and a pricing-only report everything in AC-08.2.
- [x] **2.** The charts show the documented values for composition, comparison, and earnings (AC-13.2 to AC-13.4), and every scale includes zero.
- [x] **3.** With an offer of $200.00, net earnings of −$20.00 appear on the negative side of a visible zero line (AC-13.5). With $222.22, net earnings of $0.00 have no bar and stay visible as text.
- [x] **4.** Target achievement shows 87.2%, 99.9%, 100.0%, 111.8%, and −1.1% for the documented offers, and the bar stays within its ends (AC-13.6).
- [x] **5.** A pricing-only comparison contains only estimated price and minimum acceptable offer, and there is no earnings chart or target achievement (AC-08.3, AC-08.4).
- [x] **6.** Every chart value is always visible as text, each chart has a title and text summary, and no meaning depends on color (AC-13.7).
- [x] **7.** Values at the input limits remain readable without overlap or clipping at 360 px (AC-13.9).
- [x] **8.** Charts meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes, including 200% text.
- [x] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Check each section by name, in both forms of the report | Component |
| 2 | Names and values of each chart; unit test of the chart data; inspect the rendered bars | Unit, Component, Manual |
| 3 | Chart data for both offers; inspect the rendered chart | Unit, Component, Manual |
| 4 | One test for each value, with the text and the ends of the bar | Component, Manual |
| 5 | Text test | Component |
| 6 | Text test; view without color; screen reader check | Component, Manual |
| 7 | Largest and smallest inputs, at 360 px and desktop | Manual |
| 8 | Both themes, 200% text, and keyboard | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

The test environment has no layout, so tests check data and text, and the browser shows whether the bars are right. Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW (corrections after review)

**Started from:** CHANGES_REQUESTED. The owner asked to fix both findings.

**Summary**

- **CR-001:** `createReportCharts` creates the data of all charts. `ReportPage` calls it once and keeps the result while the financial results are the same. The charts receive their bars as props.
- **CR-002:** The gap is empty space instead of an outline. `findPartGaps` takes it from the longer of two neighbors, so a small part keeps its length.

**Files** (in `frontend/src/`): modified `helpers/chart-data.ts`, `pages/ReportPage.tsx`, `components/report/{CompositionChart,ComparisonChart,EarningsChart}.tsx`, `tests/unit/chart-data.test.ts`, `tests/components/report.test.tsx`; created `tests/setup/chart-size.ts`.

**Tests added:** 8. Four give the charts a size, so that they are really drawn, and check the position and length of the bars. This replaces the earlier limitation that tests cover only data and text.

**Commands run:** `npm --prefix frontend run check`: exit 0, 507 tests passed. `npm --prefix frontend audit`: 0 vulnerabilities.

**Self-review:** The first version of the correction made all bars of the composition chart disappear, and no test noticed. It was seen in the browser. The new test failed on that version and passes now.

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** the entry below. No code changed.

**Summary:** The owner did the two remaining checks on the report and reported that both passed: VoiceOver, and Lighthouse in both themes. Browser versions and scores were not given. Criteria 6 and 8 are therefore Passed, and H8 and H9 of the handoff checklist as well.

### 2026-12-14 — PENDING_VERIFICATION

**Started from:** Planned, at `b558da7`, with the approved plan not yet committed. The owner asked to implement it directly, so there was no separate grooming. T010 and T004 were Completed. Baseline: 467 tests passed, build clean.

**Summary:** The report shows the composition, comparison, and earnings charts in the sections that list the same amounts, and a new "Target achievement" section. All work is built. VoiceOver and Lighthouse still have to be done by the owner.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `helpers/chart-data.ts` | Created | Names, exact amounts, lengths, and colors of the bars; fill of the meter |
| `helpers/formatting.ts` | Modified | `formatAxisAmount`, only for the scale |
| `constants/chart-layout.ts` | Created | Sizes that the chart library needs as numbers |
| `components/report/{CompositionChart,ComparisonChart,EarningsChart}.tsx` | Created | The three charts with their summaries |
| `components/report/{ChartCard,ChartScale,ChartAmount,HorizontalBars}.tsx` | Created | Parts that the charts share |
| `components/report/TargetAchievement.tsx` | Created | Meter with the true percentage |
| `pages/ReportPage.tsx` | Modified | Places the charts and the new section |
| `tests/unit/chart-data.test.ts` | Created | Chart data and meter |
| `tests/unit/formatting.test.ts`, `tests/components/report.test.tsx` | Modified | Scale amounts; charts and meter in the report |

**Decisions applied:** TDR-07, OQ-15, OQ-35, OQ-36, OQ-37

**Approved deviations:** Grooming was skipped, as the owner asked.

**Choices within the plan**

- Names and amounts are page text over the chart, not part of the drawing. They wrap and grow like other text, and the PDF needs no correction for them.
- The scale uses round steps of the library, such as $1K, $2K, and $3K. With very large text on a small screen, it shows only zero and the last amount.
- The meter has the role "meter" with the true percentage as its text.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Component tests "AC-09.3, AC-13.1", "AC-13.1, AC-13.2", "AC-08.2, AC-08.4" | All sections and charts present in both forms of the report | Passed |
| 2 | Unit and component tests AC-13.2 to AC-13.4; browser | Documented amounts; every scale includes $0 | Passed |
| 3 | Tests AC-13.5 and "nothing left"; browser | −$20.00 is left of the zero line; $0.00 has no bar and keeps its text | Passed |
| 4 | Five tests AC-13.6; browser for 111.8% and −1.1% | All five percentages; the bar stops at 0% and 100% | Passed |
| 5 | Test "AC-08.2, AC-08.4" | Two bars; no earnings chart or meter | Passed |
| 6 | Component tests; inspected in the browser | Names and amounts always visible, summaries present, drawing hidden from screen readers. **VoiceOver not done** | Not Executed |
| 7 | Measured in the browser, see below | No overlap, clipping, or sideways scroll | Passed |
| 8 | Both themes, 200% text, and Tab stops checked. **Lighthouse not done** | No problem found in what was checked | Not Executed |
| 9 | Belongs to finalization | — | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm --prefix frontend run check` | Exit 0: format, lint, types, 499 tests passed, coverage thresholds, build |
| `npm --prefix frontend audit` | 0 vulnerabilities |

**Manual checks:** In the built-in browser (Chromium), with the development server. A script measured the position of every bar, name, amount, and scale amount for 8 sets of inputs (reference, loss, $0.00, largest, largest loss, smallest, no contingency, pricing-only) at 360, 640, 1024, and 1280 px, and at 360 px with text at 150% and 200%. Light and Dark were viewed. No console errors, and no Tab stop in a chart. Eleven deliberate mistakes in a temporary copy were all caught by the tests.

**Build size:** JavaScript 460 kB → 841 kB (compressed 146 kB → 256 kB). The build tool now warns about files above 500 kB. The documentation has no limit for it.

**Not executed:** VoiceOver and Lighthouse in both themes: they need the owner. Firefox and Safari: covered by [T015](T015-release-verification.md).

**Self-review:** Found and fixed: a missing $0 and uneven steps on the scale; scale amounts that touched, and amounts of $80 billion that were too wide, at 360 px with 200% text; a test that could never fail, which was removed.

**Handoff checklist:** H1 to H7 and H10 to H12 passed. H8 and H9 not executed, because of VoiceOver and Lighthouse.

**Limitations and follow-ups**

- A very small part can be invisible beside a very large one, as TDR-07 accepts. Its amount is always shown.
- The test environment does not draw charts, so tests cover data and text, not bars.
- Possible follow-up: load the charts only when the report opens, so that the home page stays smaller. This needs a decision, because the React standards warn about flicker.

**For the reviewer:** Start with `HorizontalBars`. Its list and its chart divide the same height equally, which keeps bars and text together.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** Re-review of the corrections for CR-001 and CR-002, in the same session that wrote them. Areas that they cannot affect were not repeated.

**Findings:** None new.

**Earlier findings**

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | The charts call no function that creates data. In a temporary copy, the report was rendered again twice: 6 renders of the two bar charts used only 2 different sets of bars, one for each chart |
| CR-002 | Resolved | At 360 px, the contingency of $18.00 is 1.8 px wide with a gap of 2 px on each side, in Light and Dark. Bars are 24 px thick. Covered by the test "AC-13.2, CR-002" |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 507 tests passed | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| Composition chart in the browser: reference, 1%, no contingency, two equal parts, largest, smallest, and a loss; 360 and 1280 px, and 360 px with text at 200% | Every part above zero is drawn when it is wide enough, gaps are 2 px, no sideways scroll, no console errors | Passed |
| VoiceOver and Lighthouse | Done by the owner before these corrections. Reused: text, summaries, and structure did not change, only the width of three shapes that are hidden from screen readers | Passed |

**Acceptance criteria:** 1 to 8 passed. Criterion 9 belongs to finalization.

**Approval checklist:** A1 to A16 passed, except A2 for criterion 9, which finalization checks.

**Approved deviations:** Grooming was skipped, as the owner asked.

**Remaining risks and limitations:** With the largest inputs, a part of $2 million beside $80 billion is too small to see. TDR-07 accepts this. The larger download stays a possible follow-up.

**Next action:** `finalize-task`

### 2026-12-14 — CHANGES_REQUESTED

**Scope:** First review of the uncommitted changes on `feat/T011-report-charts`, compared with `b558da7`. The same session wrote the code, so this is not an independent review by another person or session.

**Files reviewed:** every file in the Implementation Record, `ReportPage`, the changed tests, and the changed documents. No dependency, lockfile, or configuration changed, and nothing unrelated is included.

**Findings**

#### CR-001 — Chart data is created inside the charts
- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Architecture and standards · **Status:** Open
- **Location:** `CompositionChart.tsx`, `ComparisonChart.tsx`, and `EarningsChart.tsx` in `frontend/src/components/report/`
- **Problem and evidence:** Each chart receives financial results and calls `create…Bars` while it renders. The bars are new objects on every render.
- **Expected / actual:** Data is created outside and received as props, and stays the same while results do not change / it is created inside and is new every time
- **Impact:** None visible today, because nothing on the report changes while it is open. The simulator of T013 will render this page on every key, and then all charts would be given new data although their results did not change.
- **Source:** How, step 1: "Charts receive this data as props". [React standards](../engineering-standards/react.md): "create their data from results, not inside the chart; keep it stable while results are unchanged"
- **Recommended fix:** Create the bars where the results are read, keep them while the results are the same, and pass them to the charts.
- **Verify by:** Code, and the existing tests

#### CR-002 — The gap hides a small part of the price
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `CompositionChart.tsx`, the outline of `Bar`
- **Problem and evidence:** The gap is an outline in the Surface color, which covers 1 px on every side of a part. With an existing rate of $45 and 1% contingency at 360 px, the contingency of $18.00 is about 2 px wide and disappears. A double gap remains in its place.
- **Expected / actual:** A 2 px gap between touching parts / the gap also covers the parts, and makes the bar 2 px thinner
- **Impact:** A possible contingency cannot be seen in the bar. The legend still shows it. TDR-07 accepts that very small parts can be invisible, but here the outline causes it.
- **Source:** [Charts](../design-system/charts.md), [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md)
- **Recommended fix:** Make the gap without covering a small part, for example only on one side and never over its whole width.
- **Verify by:** The same inputs in the browser, and the reference example

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Section test; report viewed | Everything of AC-13.1 and AC-08.2 is present | Passed |
| 2 | Independent calculation; chart text read in the browser | All amounts match; scales include $0 | Passed |
| 3 | Independent calculation; charts viewed | −$20.00 left of the zero line; $0.00 without a bar | Passed |
| 4 | Independent calculation; tests | 87.2%, 99.9%, 100.0%, 111.8%, −1.1% match | Passed |
| 5 | Code path and test | Two bars; no earnings chart or meter | Passed |
| 6 | Code, test, and the owner's VoiceOver check | Every amount is text, each bar is named, summaries are present | Passed |
| 7 | Largest and smallest inputs in the browser; measurements of the implementation at 360 px reused | Readable, no clipping | Passed |
| 8 | Both themes; owner's Lighthouse check; 200% text reused from the implementation | No problem except CR-002 | Passed |
| 9 | Belongs to finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 499 tests passed, build clean except the notice about file size | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| Calculation with exact fractions, from the rules in the PRD | 9 sets of inputs. The four main offers match the documented values. For five others, including the limits, all nine amounts and the percentage match the text in the charts | Passed |
| Changing the width while the report is open: 1280, 360, 700, 1024, 360, 1280 px | Charts follow, bars stay with their names, no sideways scroll | Passed |
| Time from "Update report" to visible bars, development server | 66 to 73 ms in five tries; NFR-05 allows 100 ms | Passed |
| Search for type escapes, color codes, logging, storage, and requests | None | Passed |
| VoiceOver, and Lighthouse in both themes | Passed, reported by the owner on 2026-12-14; versions and scores not given | Passed |
| PDF | Does not exist before [T014](T014-pdf-export.md) | Not Applicable |

**Approval checklist:** A1 to A4, A6, A7, and A9 to A14 passed. A5, A8, A15, and A16 failed because of CR-001.

**Approved deviations:** Grooming was skipped, as the owner asked.

**Remaining risks and limitations:** The compressed JavaScript grew from 146 kB to 256 kB and is also loaded on the home page. No approved limit exists, so this is not a finding. Loading the charts later is a possible follow-up.

**Next action:** `implement-task` for CR-001, and for CR-002 if the owner wants it fixed now. Then a re-review.

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#21](https://github.com/Rowan-habashy/ratecraft/pull/21), merged with the owner's approval as `f083c03`
**Preview:** <https://ratecraft-git-feat-t011-report-charts-rowans-projects-7a8d847a.vercel.app>, commit `949d238`: pricing-only report, offers of $2,500.00 and $200.00, 360 px in Dark, and 1280 px in Light correct; no console errors
**Production:** <https://ratecraft-one.vercel.app>, deployment of `f083c03` succeeded. It serves the same files as the reviewed build. At 360 px in Light: an offer of $0 is refused, the pricing-only report has two charts, all five documented percentages and the documented amounts are correct; no console errors
**Definition of Done:** all checks passed
**Story status:** US-08 and US-13 changed to Implemented: all their criteria are verified and in production, together with [T009](T009-project-and-offer-steps.md) (AC-08.6) and [T010](T010-financial-report.md) (AC-08.1, AC-08.3, AC-08.5, AC-13.8)
**Follow-ups:** the charts could load only when the report opens, to make the first page smaller

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the re-review.

**Acceptance criteria:** 1 to 8 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 9 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 507 tests passed; formatting, lint, types, coverage thresholds, and build clean, except a notice about file size | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage. VoiceOver and Lighthouse were done before the corrections, as explained in the review.

**Documentation updated:** decisions, AC-13.5, Design System, and system design during planning; the task index.

**Related stories:** US-08 (.2, .4), US-13 (.1 to .7, .9)

**Branch:** `feat/T011-report-charts`

**Approved deviations:** Grooming was skipped, as the owner asked.

**Still to verify:** pull request checks, preview, merge, and production
