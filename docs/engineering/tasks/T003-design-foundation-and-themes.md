# T003 — Build the design foundation and themes

**Status:** Planned

## What

RateCraft needs its own visual foundation, in Light and Dark, before any screen is built.

**Expected outcome:** a page shell with the wordmark and theme switch works in both themes, and later screens can be built from tokens and shared components only.

**In scope**

- All tokens for both themes, and the shadcn/ui mapping
- Inter as a local font file
- Button (Primary, Secondary, Quiet), Card, Message, and Badge
- Header with wordmark and theme switch
- Theme provider, first-paint script, and saving the choice
- Application error boundary with reload

**Out of scope**

- Destructive button and confirmation dialog: [T012](T012-cancel-and-start-over.md)
- Text field: [T008](T008-home-page-and-wizard-start.md); table and meter: [T010](T010-financial-report.md) and [T011](T011-report-charts.md)
- Starting over from the error boundary: [T012](T012-cancel-and-start-over.md)

## Why

Every screen depends on these values. Adding the Dark theme later would mean revisiting every component. A theme chosen before the first paint avoids a flash for users in dark surroundings (US-18).

## How

1. Define every token from [Colors](../design-system/colors.md), [Typography and layout](../design-system/typography-and-layout.md), and the motion table in [Components](../design-system/components.md) once in `frontend/src/styles/`, with Dark values applied when the page is marked as dark. Connect them to Tailwind CSS and to the shadcn/ui names, and remove access to the default palette.
2. Add the Inter variable font file with its license to `frontend/src/assets/`. The owner confirms the download source first.
3. Add the storage helper in `helpers/browser-storage`. It reads, writes, and removes text and reports failure; the caller decides what to do.
4. Build the theme provider in `context/`, separate from the pricing session, following [Themes and PDF](../design-system/themes-and-pdf.md). It holds the choice, follows the device while System is selected, removes its listener, and treats unknown or unreadable values as System.
5. Add the small script in `frontend/index.html`. It uses the same key and rules as the provider. A comment in each place names the other.
6. Add the shared components with shadcn/ui, replacing its theme-specific styles, transparent colors, and default sizes with tokens. Include only the variants listed above.
7. Build the header in `components/layout/`. The theme switch is one labeled group with icon and text, and uses the theme hook.
8. Add the error boundary in `components/layout/` as the one approved class component, outside the providers. It explains what happened and offers a reload, without technical details.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Colors](../design-system/colors.md) | No Change Required | All values for this scope are defined. OQ-28 concerns only the Destructive button, which is out of scope |
| [Themes and PDF](../design-system/themes-and-pdf.md) | No Change Required | Behavior is fully described |
| [React](../engineering-standards/react.md) | Update Required | The error boundary must be a class |
| [Source structure](../system-design/source-structure.md) | Update Required | Gives the error boundary a location |

**Approved changes made:** On 2026-12-13: OQ-27 added to the decisions and React standards; error boundary added to the source structure.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-04, JTBD-06
- **Stories and criteria:** US-18: AC-18.1, 18.2, 18.4, 18.5, 18.8. Prepares AC-18.3, 18.6, 18.7, and 18.9
- **Requirements:** FR-06, NFR-04, NFR-06
- **Decisions:** OQ-11 to OQ-18, OQ-27, [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md), [TDR-10](../../TDRs/TDR-10-centralized-theming-with-semantic-tokens.md)
- **Design System:** [Colors](../design-system/colors.md), [Typography and layout](../design-system/typography-and-layout.md), [Components](../design-system/components.md), [Themes and PDF](../design-system/themes-and-pdf.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Reliability and security](../engineering-standards/reliability-and-security.md)

## Dependencies

- [T002](T002-publish-repository-and-hosting.md): provides the repository, branches, and previews that this task is delivered through

## Acceptance Criteria

- [ ] **1.** Without a saved choice, the theme matches the device, and follows a change of the device setting without a reload (AC-18.1, AC-18.2).
- [ ] **2.** A chosen theme applies at once to the whole page and is used after the browser is reopened, even if the device differs (AC-18.4).
- [ ] **3.** With Dark in use, loading and refreshing never shows Light first (AC-18.5).
- [ ] **4.** With Local Storage blocked or holding an unknown value, System is used and a new choice works until the page is closed (AC-18.8).
- [ ] **5.** Only the theme choice is written to Local Storage.
- [ ] **6.** No color, size, or shadow value is defined outside `frontend/src/styles/`, and default Tailwind colors are unavailable.
- [ ] **7.** Every contrast pair used here meets the verified values in both themes, and disabled, hover, pressed, and focus states match the Design System.
- [ ] **8.** The theme switch works by keyboard, announces the selected option, and the header fits at 360 px and at 200% text size.
- [ ] **9.** An unexpected rendering error shows an explanation and a working reload, without a technical message.
- [ ] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Tests with a replaced device setting; manual change of the device setting | Component, Manual |
| 2 | Test of saving and restoring; manual reopening | Component, Manual |
| 3 | Recorded check with slowed loading, in the production build | Manual |
| 4 | Tests for both cases | Component |
| 5 | Test; inspect browser storage | Component, Manual |
| 6 | Search the source; try a default color in a temporary copy | Manual |
| 7 | Check rendered components in both themes | Manual |
| 8 | Keyboard and screen reader check; resize | Component, Manual |
| 9 | Test with a component that fails | Component |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
