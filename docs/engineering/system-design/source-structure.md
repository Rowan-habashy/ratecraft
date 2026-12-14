# Source Structure and Responsibilities

[← System Design index](README.md)

## Repository structure

```text
frontend/        The complete React application: source, dependencies, lockfile, tool configuration, and tests
docs/            Requirements, decisions, design, standards, and tasks
.claude/         Skills for planning, building, reviewing, and finalizing
transcripts/     Transcripts of the AI sessions
README.md        Purpose, setup, commands, and hosting settings
.gitignore       Ignored files for the whole repository
.nvmrc           Node.js version for development
```

The application is separate from the documentation and workflows that describe it (OQ-30). It is one application in one folder: there are no workspaces, shared packages, or root `package.json`. All npm commands run in `frontend/`, or from the root with `npm --prefix frontend`. Generated folders (`node_modules/`, `dist/`, `coverage/`) exist only in `frontend/` and are never committed.

## Source structure

Inside `frontend/`. Other documents use short names such as `helpers/` for the folders in `frontend/src/`.

```text
index.html                   Page that loads the application and applies the theme before first paint
vercel.json                  Hosting setting: how long browsers keep the built files
src/
├── main.tsx                 Entry point: styles, error boundary, theme and session providers, App
├── App.tsx                  Shows the page for the current screen in state
├── assets/                  Images, icons, and the Inter font file
├── components/
│   ├── ui/                  shadcn/ui components, customized with design tokens
│   ├── layout/              Header with wordmark and theme switch; error boundary
│   ├── wizard/              Progress, three steps, close button
│   ├── report/              Report sections, charts, and the export version
│   └── simulator/           Simulated offer, comparison, and reset
├── pages/                   HomePage, WizardPage, ReportPage
├── hooks/                   Session access, theme access, financial results, PDF export
├── context/                 Session provider, reducer, and actions; theme provider
├── helpers/
│   ├── decimal              Decimal.js configuration and the two rounding functions
│   ├── calculations         All financial formulas
│   ├── recommendation       Recommendation rules
│   ├── formatting           Display of money, hours, and percentages
│   ├── browser-storage      Reads, writes, and removes stored text
│   ├── pdf                  Captures blocks and places them on pages
│   └── class-names          Small utility required by shadcn/ui
├── schemas/                 Input and stored-session schemas
├── types/                   Inputs, results, session state, and theme
├── constants/               Input limits, storage keys, format version, PDF layout
├── styles/                  Global styles and design tokens
└── tests/
    ├── unit/                Helpers, schemas, and reducer
    ├── components/          Pages, components, hooks, and complete journeys
    └── setup/               Shared configuration and reference examples
```

Names show content and can be adjusted during implementation. Folders inside `components/` only group related UI; they contain no financial logic and are not separate modules. All formulas stay together in one calculations helper because they share the same inputs and intermediate values.

shadcn/ui normally places its utility in `lib/`. Its configuration allows other locations, so it is pointed to the folders above. `styles/` is the only place where visual values are defined, following the [Design System](../design-system/README.md).

## Responsibilities

| Part | Does | Requirements |
| --- | --- | --- |
| `helpers/calculations` | BR-01 to BR-12, BR-14, BR-15 | FR-01 to FR-03, FR-05, FR-07 |
| `helpers/recommendation` | BR-13 | FR-04 |
| `helpers/decimal` | Precision and rounding for both | FR-01 to FR-05 |
| `helpers/formatting` | Turns exact values into US-formatted text | FR-07 |
| `constants/` | The only definition of input limits | FR-01 to FR-03, FR-06 |
| `schemas/` | Turns text into valid Decimal values or errors | FR-06 |
| `context/` | Holds the session, applies actions, saves and restores | FR-06, FR-08 |
| Results hook | Validates inputs and derives original and simulated results for every screen | FR-03, FR-07, FR-08 |
| Theme provider | Applies, follows, and remembers the theme; separate from the session | FR-06 to FR-08, NFR-06 |
| PDF hook and helper | The hook manages progress and errors; the helper creates the file | FR-09 |
| `components/wizard` | Guided input with live results | FR-06 |
| `components/report` | Report sections, used by both the screen and the PDF | FR-07, FR-09 |
| `components/simulator` | Simulated offer, comparison, and reset | FR-08 |
| `pages/` | Combine these parts into screens | FR-06, FR-07 |

The [dependency rules](architecture.md#dependency-rules) apply to all folders. Two details keep imports in one direction:

- The storage helper handles only text. `context/` checks that text with the stored-session schema, so `helpers/` never imports from `schemas/`.
- The PDF helper receives rendered page elements, not React components, so `helpers/` never imports from `components/`.
