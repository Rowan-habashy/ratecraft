# Engineering Tasks

[← Engineering index](../README.md)

The planned work for RateCraft, its order, and which task satisfies each acceptance criterion. Every task starts as Planned or Blocked. Grooming, implementation, review, and finalization follow separately, through the project skills in `.claude/skills/`.

## Tasks

| ID | Task | Description | Status | Dependencies |
| --- | --- | --- | --- | --- |
| T001 | [Initialize the base React application](T001-initialize-base-application.md) | Create the project with approved tools, folders, and one command for all checks | Completed | None |
| T002 | [Set up the GitHub repository and Vercel hosting](T002-publish-repository-and-hosting.md) | Create the public repository, first commit, and automatic deployments | Completed | T001 |
| T003 | [Build the design foundation and themes](T003-design-foundation-and-themes.md) | Add tokens, Inter, basic components, page shell, and the theme switch | Completed | T002 |
| T004 | [Verify PDF capture in all supported browsers](T004-verify-pdf-capture.md) | Prove the riskiest technical decision before the full report is built | Completed | T002, T003 |
| T005 | [Implement financial calculations and recommendations](T005-financial-calculations.md) | Build and prove every formula, rounding rule, and recommendation as pure functions | Completed | T002 |
| T006 | [Implement input validation](T006-input-validation.md) | Turn typed text into valid values or clear errors, using shared limits | Completed | T005 |
| T007 | [Implement session state, results, and recovery](T007-session-state-and-recovery.md) | Hold the session, derive results from it, and restore it after a refresh | Completed | T005, T006, T003 |
| T008 | [Build the home page and the first wizard step](T008-home-page-and-wizard-start.md) | Let a freelancer start and see a sustainable hourly rate | Completed | T003, T006, T007 |
| T009 | [Build the project and offer steps](T009-project-and-offer-steps.md) | Price a project and evaluate an optional offer in steps 2 and 3 | Completed | T008 |
| T010 | [Build the financial report and editing](T010-financial-report.md) | Show the complete result, with or without an offer, and let the user correct it | Completed | T009 |
| T011 | [Add charts and target achievement to the report](T011-report-charts.md) | Visualize price, offer, earnings, and progress toward the target | Completed | T010, T004 |
| T012 | [Add cancel and start over with confirmation](T012-cancel-and-start-over.md) | Let users discard their work safely and completely | Completed | T010, T016 |
| T013 | [Build the negotiation simulator](T013-negotiation-simulator.md) | Evaluate other offers beside the original without changing it | Completed | T011 |
| T014 | [Export the report as a PDF](T014-pdf-export.md) | Download the complete report, created on the device | Completed | T004, T013 |
| T015 | [Verify the complete application for release](T015-release-verification.md) | Prove privacy, browser support, accessibility, and speed on the finished product | Planned | T012, T014, T019 |
| T016 | [Give the wizard its own full-screen layout](T016-full-screen-wizard.md) | Remove distractions from the wizard, and let users leave it safely | Completed | T008 |
| T017 | [Arrange the report as a dashboard](T017-report-layout.md) | Put key figures and the recommendation first, on a wider page with two columns | Completed | T014 |
| T018 | [Give each report chart its own form](T018-report-chart-forms.md) | Show price, earnings, and target as donut, waterfall, and gauge, with tooltips | In Progress | T017 |
| T019 | [Make the simulator visual and interactive](T019-visual-simulator.md) | Try offers with a slider, and compare them with the original in charts | In Progress | T018 |

Statuses: Planned, Blocked, Ready, In Progress, Completed, Superseded.

## Order

```mermaid
flowchart TB
  T001[T001 Base application] --> T002[T002 Repository and hosting]
  T002 --> T003[T003 Design and themes]
  T002 --> T005[T005 Calculations]
  T003 --> T004[T004 PDF check]
  T005 --> T006[T006 Validation]
  T006 --> T007[T007 Session]
  T003 --> T007
  T007 --> T008[T008 Home and step 1]
  T008 --> T016[T016 Full-screen wizard]
  T016 --> T012
  T008 --> T009[T009 Steps 2 and 3]
  T009 --> T010[T010 Report]
  T010 --> T011[T011 Charts]
  T004 --> T011
  T010 --> T012[T012 Cancel and start over]
  T011 --> T013[T013 Simulator]
  T013 --> T014[T014 PDF export]
  T004 --> T014
  T012 --> T015[T015 Release verification]
  T014 --> T017[T017 Report layout]
  T017 --> T018[T018 Chart forms]
  T018 --> T019[T019 Visual simulator]
  T019 --> T015
```

Recommended order: the identifiers, one after another, with [T016](T016-full-screen-wizard.md) before [T009](T009-project-and-offer-steps.md), and [T017](T017-report-layout.md) to [T019](T019-visual-simulator.md) before [T015](T015-release-verification.md), so that the final version is verified. Some dependencies that follow from others are left out of the diagram.

- [T004](T004-verify-pdf-capture.md) comes early on purpose: it tests the riskiest decision before the report is built on it.
- [T003](T003-design-foundation-and-themes.md) and [T005](T005-financial-calculations.md) do not depend on each other and could be done at the same time. So could [T011](T011-report-charts.md) and [T012](T012-cancel-and-start-over.md).
- [T002](T002-publish-repository-and-hosting.md) may start once [T001](T001-initialize-base-application.md) has an approved code review. This is the only exception to the rule that a dependency must be Completed, because T001 is completed by being published.

## Blocking decisions

No decision blocks a task. OQ-29, which blocked [T010](T010-financial-report.md), was decided on 2026-12-14.

## Requirements coverage

Each of the 156 acceptance criteria belongs to exactly one task, the one after which it can be fully proven. Earlier tasks often prepare it, as their references state. For example, all amounts are first proven by [T005](T005-financial-calculations.md).

| Story | Criteria by task | Complete after |
| --- | --- | --- |
| US-01 Calculate a sustainable hourly rate | [T008](T008-home-page-and-wizard-start.md): .1 to .7 | T008 |
| US-02 Reassess pricing after a change | [T010](T010-financial-report.md): .1 to .4, .6; [T013](T013-negotiation-simulator.md): .5 | T013 |
| US-03 Estimate a project price | [T009](T009-project-and-offer-steps.md): .1 to .7 | T009 |
| US-04 Price a project with an existing rate | [T009](T009-project-and-offer-steps.md): .1 to .6 | T009 |
| US-05 See the real earnings of an offer | [T009](T009-project-and-offer-steps.md): .5; [T010](T010-financial-report.md): .1 to .4 | T010 |
| US-06 Get an explained recommendation | [T009](T009-project-and-offer-steps.md): .1 to .12 | T009 |
| US-07 Know the minimum acceptable offer | [T005](T005-financial-calculations.md): .2, .6; [T009](T009-project-and-offer-steps.md): .1, .4; [T010](T010-financial-report.md): .3, .5 | T010 |
| US-08 Get a report without an offer | [T009](T009-project-and-offer-steps.md): .6; [T010](T010-financial-report.md): .1, .3, .5; [T011](T011-report-charts.md): .2, .4 | T011 |
| US-09 Be guided through the calculation | [T008](T008-home-page-and-wizard-start.md): .1; [T009](T009-project-and-offer-steps.md): .2, .4 to .6; [T010](T010-financial-report.md): .3 | T010 |
| US-10 Be protected from invalid inputs | [T006](T006-input-validation.md): .1 to .11; [T009](T009-project-and-offer-steps.md): .12 to .15 | T009 |
| US-11 Recover a session after refresh | [T008](T008-home-page-and-wizard-start.md): .3, .4; [T009](T009-project-and-offer-steps.md): .1, .5; [T013](T013-negotiation-simulator.md): .2 | T013 |
| US-12 Cancel or start over safely | [T016](T016-full-screen-wizard.md): .1, .2; [T012](T012-cancel-and-start-over.md): .3 to .6 | T012 |
| US-13 Understand the full financial picture | [T010](T010-financial-report.md): .8; [T011](T011-report-charts.md): .1 to .7, .9 | T011 |
| US-14 Simulate alternative offers | [T013](T013-negotiation-simulator.md): .1 to .9 | T013 |
| US-15 Export the report as a PDF | [T014](T014-pdf-export.md): .1 to .12 | T014 |
| US-16 Keep financial information private | [T008](T008-home-page-and-wizard-start.md): .4; [T015](T015-release-verification.md): .1 to .3, .5 | T015 |
| US-17 Use RateCraft on any supported device | [T005](T005-financial-calculations.md): .6; [T015](T015-release-verification.md): .1 to .5 | T015 |
| US-18 Choose a light or dark appearance | [T003](T003-design-foundation-and-themes.md): .1, .2, .4, .5, .8; [T012](T012-cancel-and-start-over.md): .9; [T013](T013-negotiation-simulator.md): .6; [T015](T015-release-verification.md): .3, .7 | T015 |
| US-19 See the result at a glance | [T017](T017-report-layout.md): .1 to .4; [T018](T018-report-chart-forms.md): .5 to .9 | T018 |
| US-20 Explore offers visually | [T019](T019-visual-simulator.md): .1 to .10 | T019 |

A story becomes "Implemented" only after all of its criteria are verified.

| Requirement | Tasks |
| --- | --- |
| FR-01 Hourly rate | [T005](T005-financial-calculations.md), [T008](T008-home-page-and-wizard-start.md) |
| FR-02 Project pricing | [T005](T005-financial-calculations.md), [T009](T009-project-and-offer-steps.md) |
| FR-03 Net earnings | [T005](T005-financial-calculations.md), [T009](T009-project-and-offer-steps.md), [T010](T010-financial-report.md) |
| FR-04 Recommendation | [T005](T005-financial-calculations.md), [T009](T009-project-and-offer-steps.md) |
| FR-05 Minimum counteroffer | [T005](T005-financial-calculations.md), [T009](T009-project-and-offer-steps.md), [T010](T010-financial-report.md) |
| FR-06 Guided experience | [T003](T003-design-foundation-and-themes.md), [T006](T006-input-validation.md), [T007](T007-session-state-and-recovery.md), [T008](T008-home-page-and-wizard-start.md), [T009](T009-project-and-offer-steps.md), [T010](T010-financial-report.md), [T012](T012-cancel-and-start-over.md), [T016](T016-full-screen-wizard.md) |
| FR-07 Report | [T010](T010-financial-report.md), [T011](T011-report-charts.md), [T017](T017-report-layout.md), [T018](T018-report-chart-forms.md) |
| FR-08 Simulator | [T007](T007-session-state-and-recovery.md), [T013](T013-negotiation-simulator.md), [T019](T019-visual-simulator.md) |
| FR-09 PDF export | [T004](T004-verify-pdf-capture.md), [T014](T014-pdf-export.md), [T017](T017-report-layout.md) to [T019](T019-visual-simulator.md) |
| NFR-01 Financial accuracy | [T005](T005-financial-calculations.md) |
| NFR-02 Scalability | [T005](T005-financial-calculations.md); a result of the approved structure |
| NFR-03 Reliability | [T005](T005-financial-calculations.md), [T006](T006-input-validation.md), [T007](T007-session-state-and-recovery.md) |
| NFR-04 Security and privacy | [T002](T002-publish-repository-and-hosting.md), [T003](T003-design-foundation-and-themes.md), [T007](T007-session-state-and-recovery.md), [T015](T015-release-verification.md) |
| NFR-05 Performance | [T004](T004-verify-pdf-capture.md), [T014](T014-pdf-export.md), [T015](T015-release-verification.md) |
| NFR-06 Usability and accessibility | [T003](T003-design-foundation-and-themes.md), every interface task, [T015](T015-release-verification.md) |
| NFR-07 Compatibility | [T001](T001-initialize-base-application.md), [T004](T004-verify-pdf-capture.md), [T014](T014-pdf-export.md), [T015](T015-release-verification.md) |
| NFR-08 Maintainability | [T001](T001-initialize-base-application.md), [T005](T005-financial-calculations.md) |
| NFR-09 Testability | [T001](T001-initialize-base-application.md), [T005](T005-financial-calculations.md) |
