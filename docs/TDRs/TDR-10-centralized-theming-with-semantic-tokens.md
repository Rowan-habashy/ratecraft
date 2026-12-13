# TDR-10 — Centralized theming with semantic tokens

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** FR-06 to FR-09, NFR-04, NFR-06, NFR-08 · **Decisions:** OQ-11 to OQ-18

**Context and problem.** RateCraft needs its own identity in Light and Dark themes, without repeating design values in components or changing how PDFs look. This replaces the light-theme-only part of OQ-10.

| Alternative | For | Against |
| --- | --- | --- |
| **CSS variables with semantic tokens and a small theme provider** | Components adapt automatically; no dependency; works with Tailwind and shadcn/ui | The provider and first-paint script are maintained by the project |
| `next-themes` | Ready-made switching | Extra dependency for a small amount of logic |
| Theme-specific classes in every component | Common in examples | Two sets of values in each component; easy to forget one |
| Device setting only, in CSS | Simplest | Users cannot choose |
| Default shadcn/ui theme | No design work | No identity of its own |

**Decision and rationale.** Define all visual values once as CSS variables in `styles/`, with Dark values replacing Light ones when the page is marked as dark. A theme provider, separate from the pricing session, applies the choice. A small script in `frontend/index.html` applies it before the first paint. All rules and values are in the [Design System](../engineering/design-system/README.md).

| Storage for the choice | For | Against |
| --- | --- | --- |
| **Local Storage, theme only** | Remembered between visits | Remains on the device, although it reveals nothing about finances |
| Session Storage | One storage rule for everything | Forgotten when the tab closes |

**Trade-offs.** Two themes double the visual checks. In return, components contain no theme logic, and a color is changed in one place.

| Risk | Mitigation |
| --- | --- |
| Hardcoded or default colors appear | Mandatory [review checklist](../engineering/design-system/accessibility-and-review.md#review-checklist); default Tailwind colors are not used |
| A new shadcn/ui component brings its own theme styles | Adjust it to tokens before use |
| The wrong theme flashes on load | Theme applied before first paint (AC-18.5) |
| The PDF takes on Dark colors | The export version is marked as Light on its own (AC-15.12) |
| A color change breaks contrast | Repeat the contrast checks for both themes |

**Consequences and limitations.** The first-paint script is a second place that reads the saved choice, so it must use the same key and rules as the provider. Other tabs that are already open use a new choice after they reload. More themes would need only new token values.
