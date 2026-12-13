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
| Export version | The same report sections at a fixed desktop width, in the Light theme, with animation off. Details are in the [Design System](../design-system/themes-and-pdf.md#pdf-appearance) |
| Static values | Inputs shown as text; buttons, tooltips, and focus marks removed |
| Blocks | Each card group, chart with its title, or table part is one block. Each must fit on one page; longer tables are divided between rows |
| Order | Header, inputs, summary, recommendation, minimum offer, breakdowns, charts, then active simulation |
| Pages | US Letter, portrait, equal margins, page numbers |
| Consistency | Report data is fixed when the export starts, so later changes do not mix into the file |
| Simulation | Included only when active, in its own labeled blocks |
| Privacy | Libraries, fonts, and images come from the application itself; the file is created in memory |
| File name | `ratecraft-report-YYYY-MM-DD.pdf`, using the local date |

**First step in implementation:** check a representative report, with cards, charts, and design tokens, exported from both themes, in all four browsers (TDR-08). The capture scale and compression are chosen then.
