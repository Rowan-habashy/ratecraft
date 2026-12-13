# TDR-07 — Charts with Recharts

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** FR-07, FR-09, NFR-06

**Context and problem.** The report needs simple charts that handle negative values, are accessible, and can be captured in a PDF.

| Alternative | For | Against |
| --- | --- | --- |
| **Recharts** | React components, SVG output, handles negative bars | Adds bundle size, including its own dependencies |
| Chart.js | Mature, fast | Canvas output is harder to make accessible and style |
| D3 | Full control | Much more code for basic bars |
| HTML and CSS bars | No dependency | Axes and negative values would be built by hand |

**Decision and rationale.** Use Recharts with a small set of forms: a stacked bar for price composition, bars for price and offer comparison, and signed bars around a zero line for earnings. Target achievement is a simple progress bar that stops at its ends, with the true percentage in text. A pie chart is not used for earnings because it cannot show a negative value.

**Trade-offs.** A larger download for simple charts, in exchange for less custom code.

**Risks and mitigations.** Charts are captured before they finish drawing → animation is off in the export version. Extreme values make bars unreadable → every value is also shown as text.

**Consequences and limitations.** Very small parts can be invisible beside very large ones; the text values remain the reference.
