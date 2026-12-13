# System Architecture

[← System Design index](README.md)

## Architectural approach

RateCraft is a static, frontend-only React application with a conventional folder structure ([TDR-01](../../TDRs/TDR-01-frontend-only-conventional-react-application.md)). Folders group code by its technical role: pages, components, hooks, context, helpers, schemas, types, and constants. There are no formal architectural layers.

Concerns are still separated. The most important boundary is that **financial logic is plain functions in `helpers/`, independent of React**.

| Folder | Responsible for | Must not |
| --- | --- | --- |
| `pages/` | Main screens: home, wizard, report. Combine components and hooks | Contain financial formulas or access storage |
| `components/` | Reusable UI, including shadcn/ui: fields, wizard steps, report sections, charts, simulator | Calculate money, decide recommendations, or access storage |
| `hooks/` | Reusable React logic: reading the session, deriving results, running the PDF export | Contain financial formulas |
| `context/` | Shared state: session provider with separate state and dispatch contexts, reducer, and actions; saving and restoring the session; a separate theme provider | Store calculated results or contain formulas |
| `helpers/` | Financial calculations, recommendation rules, Decimal.js setup and rounding, formatting, and other utilities | Use React or application state |
| `schemas/` | Zod validation of inputs and the stored session | Define limits or formulas |
| `types/` | Shared TypeScript types | Contain logic |
| `constants/` | Input limits and application constants | Contain logic |
| `styles/` | Global styles and all design tokens for both themes | Be bypassed with hardcoded values elsewhere |
| `assets/` | Images, icons, and fonts | — |
| `tests/` | Unit tests, component tests, shared setup | Be imported by application code |

## Dependency rules

```mermaid
flowchart TB
  entry["Entry points<br/>main, App"] --> pages
  entry --> context
  pages --> components
  pages --> hooks
  components --> hooks
  hooks --> context
  hooks --> schemas
  hooks --> helpers
  components -->|"formatting only"| helpers
  context --> schemas
  context --> helpers
  schemas -->|"Decimal values"| helpers
  helpers --> base["constants, types"]
```

An arrow means "may import from". Every folder may also import from `constants/` and `types/`; these arrows are left out for clarity.

1. Imports follow the arrows and never go back, which prevents circular dependencies.
2. `helpers/` imports only from `constants/`, `types/`, and libraries. The financial helpers use only one library, Decimal.js.
3. `constants/` and `types/` import nothing from other application folders.
4. Pages and components get financial results from hooks. They use helpers directly only to format values.
5. Only `context/` saves and restores the session and the theme choice, through one storage helper. The one exception is the small script in `frontend/index.html` that reads the theme before the first paint. Only the PDF helper uses the PDF libraries.
6. Basic UI and chart components receive everything through props, so they can be reused and tested alone.

These are import rules between ordinary folders, not layers: there are no interfaces, mappings, services, or repositories between them.

## Financial logic

Financial helpers receive validated values and return results. They have no state, dates, randomness, or side effects, so the same inputs always give the same output (INV-11) and they can be tested without React.

Three concerns have separate helpers: **calculations**, **recommendation rules**, and **display formatting**. The wizard, report, simulator, and PDF use the same results, so they cannot disagree ([TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)).

## Data flow

```mermaid
flowchart LR
  U([Freelancer]) -->|types| UI[Pages and components]
  UI -->|action| R[Context and reducer]
  R -->|inputs as text| K[Results hook]
  K <-->|validate| V[Schemas]
  K <-->|calculate| D[Financial helpers]
  K -->|errors or results| UI
  R <-->|save and restore| S[(Session Storage)]
  UI -->|export| X[PDF hook and helper]
  X -->|file| U
```

Data moves in one direction. Results are always derived from validated inputs and are never stored. The theme is separate from this flow and never affects it ([Design System](../design-system/themes-and-pdf.md#themes)).

## Alternatives considered

| Alternative | Why it was not chosen |
| --- | --- |
| Backend with API | Sends financial data off the device and adds hosting with no requirement behind it |
| Logic inside components | Rules would be repeated in the wizard, report, and simulator |
| Separate domain, application, and presentation layers | The earlier design. More structure than nine inputs and a few formulas need; pure helpers give the same isolation |
| A folder per feature or calculator | The calculators share inputs and results, so splitting them would add boundaries without independence |
| Full Clean or Hexagonal Architecture | Too many interfaces for a system with no interchangeable parts |
| Microservices or micro-frontends | Solve team and scale problems that RateCraft does not have |

## Quality attributes

| Attribute | How the architecture supports it | Limit |
| --- | --- | --- |
| Scalability: users | Each browser does its own work; static files can be served to any number of users | Depends on the user's device, mostly for PDF creation |
| Scalability: features | New calculators can be added as helpers, components, and pages; rules do not depend on profession | History, sharing, or several currencies would need new decisions |
| Maintainability | Each rule has one location and identifier | ESLint checks the two most important import rules; the rest depend on code review. Grouping by technical role spreads one screen's code over several folders, which would become harder to follow in a much larger application |
| Testability | Helpers, schemas, and the reducer are tested without rendering components | PDFs and charts need visual checks |
| Reliability | Validation stands in front of every calculation | — |
| Privacy | There is no server to send data to | Anyone with access to the device and open tab can see the session |

## Known limitations

- No history, synchronization, or recovery after a session ends.
- PDF text is an image and cannot be selected or read by assistive technology.
- The browser Back button leaves the application.
- PDF quality depends on browser rendering and was verified early with a sample ([TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)).
