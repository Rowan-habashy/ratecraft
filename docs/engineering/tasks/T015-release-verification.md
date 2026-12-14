# T015 — Verify the complete application for release

**Status:** Planned

## What

Some promises concern the whole application and cannot be proven by one feature: nothing is sent, every supported browser works, and everyone can use it.

**Expected outcome:** every remaining acceptance criterion has recorded evidence from the production build, and known problems are reported.

**In scope**

- Privacy, browser, accessibility, contrast, and response checks on complete journeys
- Dependency security check
- Review that every acceptance criterion has evidence

**Out of scope**

- New features
- Fixing defects that are larger than a small correction: separate tasks
- Changing a story status: done at finalization

## Why

Privacy is the main promise of RateCraft (US-16), and a missed browser or keyboard problem excludes users completely. Earlier tasks check their own screens, but not the combination.

## How

1. Add an automated test of each critical journey listed in [Testing](../engineering-standards/testing.md) that earlier tasks do not already cover. Do not repeat existing ones.
2. Prepare one checklist of complete journeys with fictional figures: offer report with simulation and PDF, pricing-only, edit, refresh, and start over.
3. Complete it in the latest two major versions of each browser, and compare the results with the documented amounts.
4. Inspect network traffic, both storages, cookies, and page address from home to PDF. Use the production address or a local production build, because previews can contain tools of the host.
5. Check keyboard, screen reader, 200% text, 400% zoom, and 360 px. Run Lighthouse or the axe extension on every screen in both themes. An automated score alone is not proof.
6. Measure the time from a valid input change to the updated result in the production build.
7. Run `npm audit` in `frontend/` and assess findings that affect released code.
8. Compare every acceptance criterion with its evidence. Report gaps. Correct small defects with a regression test, and plan larger ones separately.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Testing and traceability](../system-design/testing-and-traceability.md) | No Change Required | Manual checks are defined |
| [Requirements](../../PRDs/requirements.md) | No Change Required | Targets are defined |
| [User Stories](../../user-stories.md) | No Change Required | Story status changes at finalization, based on this evidence |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13. Dependencies and the number of criteria updated on 2026-12-14 from `6ea4f0b`, for the redesign of the report.

## References

- **Roles and jobs:** ROLE-01, ROLE-02, JTBD-01, JTBD-04, JTBD-07
- **Stories and criteria:** AC-16.1 to AC-16.3, AC-16.5, AC-17.1 to AC-17.5, AC-18.3, AC-18.7
- **Requirements:** NFR-01 to NFR-09
- **Decisions:** OQ-10, OQ-21, [TDR-09](../../TDRs/TDR-09-automated-and-manual-testing.md), [TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md)
- **System design:** [Testing and traceability](../system-design/testing-and-traceability.md)
- **Design System:** [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [Testing](../engineering-standards/testing.md), [Reliability and security](../engineering-standards/reliability-and-security.md), [Quality gates](../engineering-standards/quality-gates.md)

## Dependencies

- [T012](T012-cancel-and-start-over.md): completes discarding, which is part of the journey
- [T014](T014-pdf-export.md): completes the journey up to the PDF
- [T019](T019-visual-simulator.md): completes the redesign of the report, so that the final version is verified
- Access to the latest two major versions of Chrome, Edge, Firefox, and Safari, a screen reader, and a narrow device or its simulation.

## Acceptance Criteria

- [ ] **1.** From home to PDF, no request contains an input or result, and export makes no request to an external service (AC-16.1, AC-16.2).
- [ ] **2.** Financial data exists only in Session Storage. Local Storage contains at most the theme choice, and cookies and page address contain nothing (AC-16.3).
- [ ] **3.** No step asks for an account, payment, or key (AC-16.5).
- [ ] **4.** The journey works with the same financial results in all eight browser versions (AC-17.1).
- [ ] **5.** At 360 px, nothing is cut off and no page scrolls sideways (AC-17.2). Everything works with only a keyboard, in logical order with visible focus (AC-17.3).
- [ ] **6.** WCAG 2.2 AA shows no known failure in either theme, excluding the PDF (AC-17.4), and contrast meets the required values (AC-18.7).
- [ ] **7.** Results update within 100 ms after a valid input change (AC-17.5).
- [ ] **8.** Changing the theme updates every part of every screen at once, including charts, dialogs, and messages (AC-18.3).
- [ ] **9.** No unresolved security finding affects released code.
- [ ] **10.** All 156 acceptance criteria have a passing test or recorded check, or are reported as a gap.
- [ ] **11.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Inspect recorded network traffic | Manual |
| 2 | Inspect storage during the journey | Manual |
| 3 | Complete the journey as a new user | Manual |
| 4 | Recorded result with version and date for each | Manual |
| 5 | Complete the journey both ways | Manual |
| 6 | Manual review, screen reader, and scan of every screen | Manual |
| 7 | Performance recording of the production build on a typical laptop | Manual |
| 8 | Switch on each screen, with a dialog and messages open. In the wizard, which has no theme switch (OQ-33), change the device setting | Component, Manual |
| 9 | `npm audit`, with an assessment of each finding | Manual |
| 10 | Compare the coverage table with test names and records | Manual |
| 11 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

**Blocking:** None.

**Non-blocking:** The owner confirms which older browser versions are available for testing. A version that cannot be tested is recorded as Not Executed.
