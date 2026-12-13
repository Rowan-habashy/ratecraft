# T008 — Build the home page and the first wizard step

**Status:** Planned

## What

A beginner needs to start quickly and learn the hourly rate that their goals require.

**Expected outcome:** from the home page, a freelancer opens step 1, enters four values, and sees their target and minimum rate update as they type.

**In scope**

- Home page with purpose, privacy statement, and start action
- Wizard frame with step progress, title, and actions
- Reusable text field with unit, help, and error
- Step 1 with live results
- Display of session notices

**Out of scope**

- Steps 2 and 3: [T009](T009-project-and-offer-steps.md)
- Cancel: [T012](T012-cancel-and-start-over.md)

## Why

This is the first complete value for ROLE-01 (JTBD-01). It also establishes the field and step patterns that the rest of the wizard reuses.

## How

1. Show the page for the current screen in `App`. When the screen changes, move focus to its title and update the page title.
2. Build `HomePage` with what RateCraft does, that information is processed on the device and not sent anywhere, and that nothing is saved permanently.
3. Build the wizard frame in `components/wizard/`: full screen, with the header and step progress, following [Components](../design-system/components.md). Step names and states are text as well as icons.
4. Build the text field: visible label, unit, help, and error linked to the input, decimal keypad hint, and no number input ([TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)). It keeps only whether it was visited. The error appears after leaving the field or trying to continue.
5. Build step 1 with its four inputs. The expense help explains that a cost is entered as either monthly or project expense, not both.
6. Show the [key figures](../../PRDs/workflows-and-report.md#key-figures) for step 1 from the results hook, each with its meaning. While inputs are missing, say what is needed.
7. Announce changed results politely after typing pauses. Enter continues the step. If the step has errors, stay and move focus to the first invalid field.
8. Show session notices as Information messages that stay until dismissed.
9. Until [T009](T009-project-and-offer-steps.md) is built, Continue opens a step 2 that contains only its title and Back, so that the published page never reaches an empty screen.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Key figures](../../PRDs/workflows-and-report.md#key-figures) | Update Required | The documents did not say which figures appear in step 1 |
| [Components](../design-system/components.md) | No Change Required | Form, message, and progress patterns are defined |
| [Workflows](../../PRDs/workflows-and-report.md#workflows) | No Change Required | The flow is defined |

**Approved changes made:** On 2026-12-13: OQ-26 added to the decisions, and "Key figures" to the workflows document.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-01
- **Stories and criteria:** US-01; AC-09.1, AC-11.3, AC-11.4, AC-16.4. Prepares AC-09.2 to AC-09.6 and AC-10.12 to AC-10.15
- **Requirements and rules:** FR-01, FR-06, NFR-05, NFR-06, BR-01, BR-02, INV-13
- **Decisions:** BD-02, OQ-01, OQ-26, DD-01, DD-03, [TDR-04](../../TDRs/TDR-04-state-with-context-usereducer-and-session-storage.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **Design System:** [Components](../design-system/components.md), [Typography and layout](../design-system/typography-and-layout.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T003](T003-design-foundation-and-themes.md): provides the page shell and components
- [T007](T007-session-state-and-recovery.md): provides the session and results

## Acceptance Criteria

- [ ] **1.** Start opens the full-screen wizard at step 1 of 3 (AC-09.1), with focus on its title.
- [ ] **2.** The reference inputs show $45.83 and $50.93, and the cases in AC-01.3 to AC-01.7 show their documented amounts (AC-01.1, AC-01.3 to AC-01.7).
- [ ] **3.** The target description says that it is after commission, before taxes, and covers monthly expenses and income (AC-01.2).
- [ ] **4.** Results update without a submit action, and are absent, with a hint, while an input is missing or invalid.
- [ ] **5.** Continuing with a blank or invalid field keeps the step, shows a linked error, keeps the typed text, and moves focus to the first such field. Correcting it restores the result.
- [ ] **6.** After damaged data is discarded, home shows the notice (AC-11.3). With Session Storage blocked, the wizard works and shows the notice (AC-11.4).
- [ ] **7.** Home states that information is processed on the device and not sent anywhere (AC-16.4).
- [ ] **8.** Home and step 1 meet the [interface checklist](../design-system/accessibility-and-review.md#review-checklist) in both themes.
- [ ] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Interaction test | Component |
| 2 | Type the values and read the results | Component |
| 3 | Text test | Component |
| 4 | Interaction test | Component |
| 5 | Interaction tests for a blank, a malformed, and an out-of-range value | Component |
| 6 | Tests with prepared storage | Component |
| 7 | Text test | Component |
| 8 | Keyboard, 360 px, 200% text, screen reader, and the largest AC-01.7 amounts | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
