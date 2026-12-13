# System Architecture and Design

How RateCraft is organized, why, and how each part behaves. Rules (BR, INV) are in the [PRD](../../PRDs/README.md), the reasons for individual technologies are in the [Technical Decision Records](../../TDRs/README.md), and every visual and interaction rule is in the mandatory [Design System](../design-system/README.md). Coding and testing rules are in the mandatory [Engineering Standards](../engineering-standards/README.md). These documents describe behavior and contain no implementation code.

## Documents

| Document | Responsibility |
| --- | --- |
| [System context](system-context.md) | C4 Level 1 diagram: who uses RateCraft and where its boundary is |
| [Architecture](architecture.md) | Approach, dependency rules, data flow, alternatives, quality attributes, and limitations |
| [Source structure](source-structure.md) | Folders, files, and the responsibility of each part |
| [Data and calculations](data-and-calculations.md) | Application data structures and the calculation flow |
| [Validation and state](validation-and-state.md) | Input checks, errors, state actions, navigation, and session lifecycle |
| [Report and simulator](report-and-simulator.md) | Report and chart data, pricing-only reports, and the negotiation simulator |
| [PDF export](pdf-export.md) | Capture and download workflow |
| [Testing and traceability](testing-and-traceability.md) | Test levels, and the map from requirements to design |
