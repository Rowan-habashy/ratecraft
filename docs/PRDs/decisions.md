# Product Decisions

[← PRD index](README.md)

## Decisions

### Approved business decisions

| ID | Decision | Rationale and trade-off | Applied in |
| --- | --- | --- | --- |
| BD-01 | Hourly rate from goals, monthly expenses, billable hours, and commission | Based on the user's own needs, not market data | BR-01, BR-02 |
| BD-02 | Show gross rate and target hourly earnings | Separates what is charged from what is kept; two figures need clear labels | BR-01, BR-02 |
| BD-03 | Gross up expense recovery for commission | Otherwise the freelancer pays part of the expenses | BR-06 |
| BD-04 | Contingency on labor only | Uncertainty is in effort; overruns in expenses are not covered | BR-05 |
| BD-05 | Offer is optional | Pricing is useful before an offer exists; adds a second report form | BR-16 |
| BD-06 | Deterministic recommendation rules | Explainable and testable; ignores non-financial factors | BR-13 |
| BD-07 | Existing rate allowed, target kept | Shows whether current pricing is sustainable; needs warnings | BR-03, BR-15 |
| BD-08 | Fractional hours, up to two decimals | Matches how time is billed | [Inputs and limits](terminology-and-inputs.md#inputs-and-limits) |
| BD-09 | Input limits proposed and approved | Approved as OQ-03 | [Inputs and limits](terminology-and-inputs.md#inputs-and-limits) |
| BD-10 | Minimum prices round up; actual earnings and commission round to nearest | Never undercharges and reports earnings fairly | [Business rules and formulas](financial-rules.md#business-rules-and-formulas) |

### Approved experience decisions

| ID | Decision | Rationale and trade-off | Applied in |
| --- | --- | --- | --- |
| UX-01 | Confirm before discarding inputs | Prevents accidental loss at the cost of one more step | [Session behavior](workflows-and-report.md#session-behavior) |
| UX-02 | Recover the session with Session Storage | Survives refresh without lasting storage | [Session behavior](workflows-and-report.md#session-behavior) |
| UX-03 | Edit the relevant step, keep other inputs, recalculate, reset simulation | Fast correction; an old simulation would mislead | [Workflows](workflows-and-report.md#workflows) |
| UX-04 | Separate original and simulated results, with reset | Hypothetical figures cannot be mistaken for the real offer | BR-17 |
| UX-05 | PDF has the original report and any active simulation | Complete record, clearly labeled | [Report and PDF content](workflows-and-report.md#report-and-pdf-content) |
| UX-06 | Direct PDF download | Predictable result without print settings | [Report and PDF content](workflows-and-report.md#report-and-pdf-content) |

Technical decisions TD-01 to TD-07 are recorded in the [Technical Decision Records](../TDRs/README.md).

### Open questions

OQ-01 to OQ-33 were approved by the product owner on 2026-12-13, except OQ-29. OQ-29 and OQ-34 to OQ-43 were approved on 2026-12-14. No question is open. OQ-38 to OQ-43 belong to the redesign of the report (US-19 and US-20), and describe the application once its tasks are completed.

| ID | Question | Approved decision | Alternative not chosen |
| --- | --- | --- | --- |
| OQ-01 | What does the target include? | Income **and** monthly expenses, per billable hour | Income only |
| OQ-02 | Where does rounding happen, and what decides? | Exact target; prices rounded up; exact comparisons; achievement rounded down to 0.1% | Rounding the target first, which made the estimated price fall below the minimum offer in about 23% of 200,000 random cases |
| OQ-03 | Input limits? | [Inputs and limits](terminology-and-inputs.md#inputs-and-limits) | Tighter limits; commission up to 90% |
| OQ-04 | One commission or one per project? | One shared rate | Project override |
| OQ-05 | What is an existing rate? | Gross customer rate, used as entered, with warnings | Net rate, grossed up |
| OQ-06 | What can the simulator change, and when? | Offer only; available without an offer, starting empty; in the PDF only when active | Offer required; hours and expenses too |
| OQ-07 | Edit, cancel, and recovery? | Edits return to the report; a changed value resets the simulation; refresh restores everything; Cancel and Start over discard everything after confirmation | Cancel undoes only the edit |
| OQ-08 | PDF libraries? | `html2canvas-pro` and `jsPDF`, section by section, US Letter | `html-to-image`; `@react-pdf/renderer` |
| OQ-09 | Supporting packages and router? | Listed packages approved; no router | React Router |
| OQ-10 | Quality targets? | NFR-05 to NFR-07, US number format. The original light-theme-only part was replaced by OQ-12 | Lighter targets |
| OQ-11 | Two palette colors with too little contrast? | Darken Light Muted Foreground to `#5B6B80` and Light Destructive to `#C81E1E` | Muted only; neither |
| OQ-12 | Which theme on a first visit? | Follow the device; options are System, Light, and Dark | Always start Light |
| OQ-13 | Where is the theme remembered? | Local Storage, theme only; financial data stays in Session Storage | Session Storage |
| OQ-14 | Which theme do PDFs use? | Always Light | Match the active theme |
| OQ-15 | Additional color tokens? | Supporting and chart colors in the [Design System](../engineering/design-system/colors.md#color-tokens) | Shades of teal for charts |
| OQ-16 | How is Inter loaded? | Font file in `assets/` | Fontsource package |
| OQ-17 | Overall style? | Shapes, sizes, spacing, and motion in the [Design System](../engineering/design-system/README.md) | Sharper and denser; softer and rounder |
| OQ-18 | Brand mark? | Text wordmark | Wordmark with icon; supplied logo |
| OQ-19 | Linting and formatting tools? | ESLint with typescript-eslint and the React Hooks rules, and Prettier | Also `jsx-a11y`; Biome |
| OQ-20 | Test coverage requirement? | 100% of branches in financial and validation logic, measured with `@vitest/coverage-v8`; no percentage elsewhere | 80% everywhere; no measurement |
| OQ-21 | Accessibility checks beyond manual testing? | Role-based component tests, plus Lighthouse or the axe browser extension | `jest-axe` |
| OQ-22 | Where do quality checks run? | One local command | GitHub Actions; commit hooks |
| OQ-23 | How is the session context structured? | Separate state and dispatch contexts | One combined context |
| OQ-24 | Use React Compiler? | No; memoize by evidence | Yes |
| OQ-25 | Where is RateCraft kept and published? | Public GitHub repository and Vercel static hosting ([TDR-11](../TDRs/TDR-11-static-hosting-with-github-and-vercel.md)) | Private repository |
| OQ-26 | Which figures appear in each wizard step and in the summary cards? | [Key figures](workflows-and-report.md#key-figures) | Recommendation only in the report; more summary cards |
| OQ-27 | May one component be a class? | Yes, only the application error boundary, because React offers no other way to catch rendering errors | A further dependency |
| OQ-28 | What color is the text of a Destructive button on hover? | A Destructive Foreground token with existing colors: `#FFFFFF` in Light and `#101918` in Dark | Primary Foreground; another hover style |
| OQ-29 | Which date is the report's creation date? | The device's current date when the report is shown or exported. Nothing is stored, so the date changes when the report is opened again on another day | The date when the report was first created, stored with the session |
| OQ-30 | Where is the application in the repository? | In `frontend/`, separate from documentation and workflows, without monorepo tools | At the repository root |
| OQ-31 | Is branch coverage alone enough for financial and validation files? | No. These files also need 100% of functions, because a formula without conditions has no branches and would pass untested. Extends OQ-20 | Branches only |
| OQ-32 | How wide is the PDF layout, and how large are its margins? | 800 px wide, with 0.5 inch margins on every side. Normal text prints at about 10.8 pt and the smallest at about 8 pt. Extends OQ-08 | 720 px: larger text, more pages; 1024 px: text too small to read comfortably |
| OQ-33 | What surrounds the wizard? | Only a close button at the top right, which is Cancel. The header with the wordmark and theme switch is hidden, so that nothing distracts. The theme still applies and, with System, follows the device | The header on every screen |
| OQ-34 | Which is the main action when a step was opened from the report? | "Update report", also for the Enter key. In steps 1 and 2, Continue is a secondary button beside it | Continue as the main action |
| OQ-35 | Which direction do the bars of the earnings chart have? | Horizontal, like the other charts. A negative amount is on the other side of the zero line. AC-13.5 is worded accordingly | Vertical bars, with a negative amount below the line. Large values would not fit on a phone |
| OQ-36 | Where are the name and value of a bar? | On a line directly above the bar, at every width | Beside the bar on wide screens, and above it on small ones |
| OQ-37 | Do the charts have tooltips? | **Replaced by OQ-40 on 2026-12-14.** No. Every value is always visible | Tooltips that repeat the values, also on keyboard focus |
| OQ-38 | How is the report arranged? | Results first, up to 1280 px wide: summary cards with the minimum acceptable offer emphasized, recommendation, charts in two columns, with the hourly rate below target achievement, then simulator and inputs. "Edit inputs" at the top opens step 1 | Inputs stay below the title, so that results start further down; 1120 px as on other pages |
| OQ-39 | Which chart forms are used? | Price: donut. Offer to net earnings: waterfall with horizontal steps. Target: gauge. Price, offer, and minimum: horizontal bars, as before. Simulator: paired bars for original and simulated, and a line for hourly earnings by offer. OQ-35 and OQ-36 still apply to all bars | Vertical waterfall: large amounts do not fit on a phone. The earlier stacked bar, separate bars, and progress bar |
| OQ-40 | Do the charts have tooltips? | Yes, as a convenience. Everything in them is also available without them. Replaces OQ-37 | No tooltips |
| OQ-41 | Which charts follow the simulator? | Only its own. The charts of the report never change (AC-14.2) | Simulated values in the report's charts too |
| OQ-42 | Which range has the simulator's slider? | [Slider range](workflows-and-report.md#slider-range). The field accepts every valid offer | From break-even to the estimated price |
| OQ-43 | What is `P` called? | Estimated project price, as everywhere | Recommended project price, which could be confused with the recommendation |

## Approved details

Writing testable criteria required these small details. All five were approved by the product owner on 2026-12-13.

| ID | Detail | Follows from |
| --- | --- | --- |
| DD-01 | Required fields do not default to 0; the user enters 0 | No results from missing information |
| DD-02 | Inputs accept digits and one decimal point only: no `$`, commas, or exponents | Avoids guessing what "1,50" means |
| DD-03 | A target below half a cent shows "less than $0.01" | Never show a misleading $0.00 |
| DD-04 | The PDF is named `ratecraft-report-YYYY-MM-DD.pdf` and contains no name | Privacy |
| DD-05 | Cancel asks for confirmation even when nothing has been entered | One consistent rule |

## Business trade-offs

| Choice | Benefit | Cost |
| --- | --- | --- |
| Target includes monthly expenses (OQ-01) | Accepted offers sustain the business | The target is higher than take-home pay and needs explaining |
| Minimum prices round up at each line | Never undercharges; lines add up exactly | The price is slightly above the exact need: up to a cent per project hour from the rounded rate, plus a few cents from the lines |
| Decisions use exact values (OQ-02) | Minimum offer and recommendation always agree | Two amounts can look equal on screen while the recommendation differs; the explanation covers this |
| Minimum offer excludes contingency | It is a true minimum | It leaves no margin for overruns |
| One commission rate (OQ-04) | Simple, and consistent between steps | Users on several platforms must edit it for each case |
| Cancel discards everything (OQ-07) | One predictable rule | A mistaken edit cannot be undone in one action |
| Light and Dark themes (OQ-12) | Comfortable for more users and conditions | Every screen must be checked twice; PDFs stay Light |
| No saved history | Privacy and simplicity | The PDF is the only lasting record, and it cannot be loaded back |
| Deterministic rules, not market data | Explainable and private | Cannot say whether customers will accept a price |
