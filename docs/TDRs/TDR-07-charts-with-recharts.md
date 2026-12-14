# TDR-07 — Charts with Recharts

[← TDR index](README.md)

**Status:** Accepted, forms revised 2026-12-14 (OQ-39, OQ-40) · **Requirements:** FR-07, FR-09, NFR-06

**Context and problem.** The report needs simple charts that handle negative values, are accessible, and can be captured in a PDF.

| Alternative | For | Against |
| --- | --- | --- |
| **Recharts** | React components, SVG output, handles negative bars | Adds bundle size, including its own dependencies |
| Chart.js | Mature, fast | Canvas output is harder to make accessible and style |
| D3 | Full control | Much more code for basic bars |
| HTML and CSS bars | No dependency | Axes and negative values would be built by hand |

**Decision and rationale.** Use Recharts with a small set of forms, listed in [Charts](../engineering/design-system/charts.md). A donut is used only for the price, whose parts are never negative and add up to a whole. Earnings use a waterfall, because a net loss cannot be a share of a whole. The gauge stops at its ends, with the true percentage in text.

Until 2026-12-14, the forms were a stacked bar, signed bars, and a progress bar. They were simpler, but the report looked the same everywhere and showed no relation between an offer and its result.

**Trade-offs.** A larger download for simple charts, in exchange for less custom code.

**Risks and mitigations.** Charts are captured before they finish drawing → animation is off in the export version. Extreme values make bars unreadable → every value is also shown as text.

**Consequences and limitations.** Very small parts can be invisible beside very large ones; the text values remain the reference.
