# Themes and PDF Appearance

[← Design System index](README.md)

## Themes

### Behavior

| Topic | Rule |
| --- | --- |
| Options | **System**, **Light**, and **Dark** |
| First visit | System: follows the device and changes with it, without a reload |
| Choosing Light or Dark | Applies at once everywhere and overrides the device until changed |
| Saving | Only the choice is kept, in Local Storage. It contains no financial or personal data (OQ-13) |
| Missing or unknown saved value | System |
| Storage blocked | The choice works until the page is closed |
| Location | Theme switch in the header of every screen except the wizard, which has no header (OQ-33) |
| Effect on work | None: inputs, results, simulation, focus, and scroll position do not change |
| Cancel or Start over | Does not change the theme |

### How it works

```mermaid
flowchart TD
  A[Page opens] --> B{Saved choice?}
  B -- Light --> L[Apply Light]
  B -- Dark --> D[Apply Dark]
  B -- None or unknown --> C{Device setting}
  C -- Light --> L
  C -- Dark --> D
  L & D --> P[First paint]
  P --> S{Theme switch used?}
  S -- Light or Dark --> W[Apply and save]
  S -- System --> R[Apply device setting, follow changes]
```

1. All tokens are CSS variables in `frontend/src/styles/`. Light values are the default, and Dark values replace them when the page is marked as dark.
2. A very small script in `frontend/index.html` marks the page **before the first paint**, so the wrong theme never flashes.
3. A theme provider in `context/`, separate from the pricing session, holds the choice, follows the device, and saves changes.
4. Components use tokens and therefore adapt automatically. This includes charts, dialogs, and browser elements such as scroll bars.

## PDF appearance

**PDFs always use the Light theme**, whichever theme is active (OQ-14). Every PDF of the same report looks the same and prints well.

- The export version is marked as Light on its own, so the visible page does not change or flicker during export.
- It uses the same tokens, Inter font, wordmark, cards, and charts as the Light report, at a fixed width.
- Page numbers are the only exception to Inter. They use Helvetica, a standard PDF font, so that no second font file is needed.
- The page is white (Surface), not Background, to save ink. Shadows and motion are off.
- Buttons, the theme switch, tooltips, and focus rings are left out.
- Simulated results keep their badge, dashed edge, and tint, so they remain clear in black-and-white print.

Content, page size, and pagination are defined in the [PRD](../../PRDs/workflows-and-report.md#report-and-pdf-content).
