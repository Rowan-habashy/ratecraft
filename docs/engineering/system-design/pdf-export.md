# PDF export

[← System Design index](README.md)

```mermaid
sequenceDiagram
  actor F as Freelancer
  participant R as Report
  participant X as PDF hook and helper
  participant L as PDF libraries
  F->>R: Export PDF
  R->>X: Report data as currently shown
  X->>X: Disable button, show progress
  X->>L: Load on first use
  X->>X: Render export version off screen
  X->>X: Wait for fonts and charts
  loop Each block
    X->>L: Capture block as image
    X->>X: Place on page, or start a new page if it does not fit
  end
  X->>F: Download file
  X->>X: Remove export version, enable button
  Note over X,F: On any failure: clean up, show an error, keep the report, allow retry
```

| Topic | Design |
| --- | --- |
| Export version | The same report sections, 800 px wide (OQ-32), in the Light theme, with animation off. Details are in the [Design System](../design-system/themes-and-pdf.md#pdf-appearance) |
| Static values | Inputs shown as text; buttons, tooltips, and focus marks removed |
| Blocks | Each card group, chart with its title, or table part is one block. Each must fit on one page; longer tables are divided between rows |
| Order | The same as on the page: header, summary, recommendation, charts with their breakdowns, target achievement with the hourly rate, simulator, inputs. The simulator consists of several blocks, because together they can be taller than a page |
| Pages | US Letter, portrait, 0.5 inch margins (OQ-32), page numbers |
| Consistency | Report data is fixed when the export starts, so later changes do not mix into the file |
| Simulation | Included only when active, in its own labeled blocks |
| Privacy | Libraries, fonts, and images come from the application itself; the file is created in memory |
| File name | `ratecraft-report-YYYY-MM-DD.pdf`, using the local date |

## Capture settings

Chosen in [T004](../tasks/T004-verify-pdf-capture.md) on 2026-12-13 from a sample of three pages.

| Setting | Value | Reason |
| --- | --- | --- |
| Scale | 2 | Text is clearly sharper than at 1.5. Scale 3 adds little, and files are about 40 to 60% larger |
| Image format | PNG with fast compression | Lossless. JPEG files were 3 to 4 times larger, and stronger compression saved 3% but took longer |
| Window width during capture | 1280 px | Token sizes depend on the window, so a phone would otherwise give another layout |

| Engine | Time | File size |
| --- | --- | --- |
| Chrome 158 | 1.2 s; 3.3 s with a processor slowed down 4 times | 403 KB |
| Firefox 150 | 1.3 s | 360 KB |
| WebKit of macOS, the engine of Safari | 1.2 to 1.3 s | 399 KB |

Measured on an Apple M3 Pro. A tab in the background can take much longer, because browsers slow it down.

The helper corrects two things that the capture library does not do itself, only in the copy that is captured:

- **Chart labels** become page text. The library turns a chart into an image, which cannot use Inter.
- **Digits in tabular numbers** are placed one by one, each in the middle of its space. Without it, columns of amounts do not line up, or narrow digits such as 1 leave a visible gap.

The width of 800 px applies to the normal text size. If the browser has larger text, the export version grows with it and is made smaller again on the page. The layout stays the same, and no block becomes taller than a page.

Charts only draw while the page is visible. If the user changes to another tab at the start, the export can wait until they return.

For each block, the capture library makes a copy of the page, which loads the stylesheet again. Browsers must therefore keep the application's files ([TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md)). Otherwise an export is slow on a slow connection, and fails without one.

Page numbers use a standard PDF font, because they are not captured from the page.

The owner confirmed that the file looks correct in Safari 26.3.1. Its time there was not measured separately from its engine. Edge was not tested ([TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)).
