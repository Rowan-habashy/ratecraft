# TDR-01 — Frontend-only conventional React application

[← TDR index](README.md)

**Status:** Accepted, revised 2026-12-13 · **Requirements:** NFR-02, NFR-04, NFR-07, NFR-08, NFR-09

**Revision.** TD-02 originally approved a lightweight layered architecture with separate domain, application, and presentation layers. The product owner replaced it with a conventional React structure because the layers were more than this application needs. Frontend-only and all financial rules are unchanged.

**Context and problem.** RateCraft handles sensitive figures, needs no shared data, and must run locally without paid services. Its financial rules must be reliable and testable apart from the interface, but the application is small: three screens, nine inputs, and one set of formulas.

| Alternative | For | Against |
| --- | --- | --- |
| **Frontend only, conventional React folders with pure helpers** | Private, familiar, few concepts, financial logic still isolated | Boundaries are conventions; code for one screen is spread over several folders |
| Frontend only, formal layers | Strong, named boundaries | Extra structure and mapping for a small calculator |
| Frontend only, folder per feature | Related code stays together | The calculators share inputs and results, so features would not be independent |
| Logic inside components | Fastest start | Rules spread across screens; the report and simulator could disagree |
| Frontend with a backend API | Central rules, saved history | Financial data leaves the device; hosting and security work with no requirement behind them |
| Full Clean or Hexagonal Architecture | Strongest isolation | Interfaces and adapters with only one implementation each |

**Decision and rationale.** Build a static single-page application organized into `assets`, `components`, `pages`, `hooks`, `context`, `helpers`, `schemas`, `types`, `constants`, `styles`, and `tests`. The application and everything it needs to build is in `frontend/`, apart from the project documentation and workflows (OQ-30). Any React developer will recognize it. The main benefit of layers was independent, testable financial logic, and pure helper functions provide that without the rest. A server would add risk without value.

**Trade-offs.**

| Gained | Given up |
| --- | --- |
| Less structure to learn and maintain | Named layers that make a wrong import more obvious |
| Easy to find code by its type | Changing one screen can touch several folders |
| No mapping between layers | Less guidance if the application grows much larger |

**Risks and mitigations.** Financial logic could move into components or hooks → rules require it to stay in `helpers/`, checked by ESLint where possible and in code review. `helpers/` could become a mixed collection → calculations, recommendation, formatting, and utilities have separate files. Circular imports → [one-way import rules](../engineering/system-design/architecture.md#dependency-rules). Users could expect saved work → the home page explains that nothing is stored permanently.

**Consequences and limitations.** No sync across devices, history, or recovery after the tab closes. Adding these would need a new decision, although the financial helpers could be reused unchanged. If RateCraft grows into several independent tools, a folder per feature should be reconsidered.
