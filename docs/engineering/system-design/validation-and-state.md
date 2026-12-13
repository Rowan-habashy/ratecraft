# Validation, State, and Session

[← System Design index](README.md)

## Validation and errors

Schemas in `schemas/` apply the limits defined in `constants/`. Each input follows these checks:

```mermaid
flowchart TD
  A[Text typed] --> B{Blank?}
  B -- Yes --> C{Optional field?}
  C -- Yes --> D[Value absent]
  C -- No --> E[Required error]
  B -- No --> F{Plain number?}
  F -- No --> G[Format error]
  F -- Yes --> H{Two decimals or fewer?}
  H -- No --> I[Decimals error]
  H -- Yes --> J{Within limits?}
  J -- No --> K[Range error with limits]
  J -- Yes --> L[Decimal value]
```

- Spaces around a value are ignored. The text the user typed is always kept.
- A field's error appears after the user leaves it or tries to continue, not on the first keystroke. Results that need the field disappear as soon as it is invalid.
- Continuing with errors moves focus to the first invalid field.
- Warnings about a low existing rate are results, not validation errors, and never block.
- Other errors are handled as listed in [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md).

## State and navigation

The screens and transitions are shown in the [PRD workflow diagram](../../PRDs/workflows-and-report.md#workflows). The reducer in `context/` holds all shared state, which changes only through these actions:

| Action | Effect |
| --- | --- |
| Start | Creates an empty session at step 1 |
| Change input | Updates one field. If the text differs, clears the simulated offer |
| Continue | Moves forward if the current step is valid |
| Back | Moves to the previous step; keeps all values |
| Edit from report | Opens a step and marks it as opened from the report |
| Update report | Opens the report if all steps are valid; otherwise opens the first invalid step |
| Set simulated offer | Updates only the simulated offer |
| Reset simulation | Clears the simulated offer |
| Discard | Clears everything and opens home (Cancel or Start over, after confirmation) |
| Restore | Loads a valid stored session |

The theme is not part of this state, so changing it cannot affect inputs or results, and Discard does not reset it.

Home is the only screen without a session, so there is never an older session to choose between. When a screen changes, focus moves to its heading.

## Session lifecycle

```mermaid
stateDiagram-v2
  [*] --> Check: App opens
  Check --> NoSession: Nothing stored
  Check --> NoSession: Damaged or unknown format, discarded with notice
  Check --> Active: Valid, restored
  NoSession --> Active: Start
  Active --> Active: Any change, saved
  Active --> Check: Refresh
  Active --> NoSession: Cancel or Start over confirmed, data removed
```

- Restoring validates the stored structure first. Invalid *field values* are normal and are restored as typed.
- A stored report screen opens only if all inputs are still valid. Otherwise, the first invalid step opens.
- If saving fails, a notice appears once and the app continues in memory.
