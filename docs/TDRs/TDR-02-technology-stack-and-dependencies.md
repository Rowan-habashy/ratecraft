# TDR-02 — Technology stack and dependencies

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** NFR-05 to NFR-09

**Context and problem.** The application needs typed UI code, fast tooling, accessible components, and few dependencies, each with a clear purpose.

| Dependency | Why it is needed | Main alternative | Why not the alternative |
| --- | --- | --- | --- |
| React, TypeScript | Component UI and typed financial data | Vue, Svelte, plain JavaScript | No advantage here; untyped money values are risky |
| Node.js, Vite | Development server and static build | Next.js | Server features are not needed |
| Tailwind CSS | Consistent styling and responsive layout | CSS Modules | More custom styling to maintain |
| shadcn/ui | Accessible components copied into the project | Material UI | Heavier and harder to restyle |
| Radix UI, `class-variance-authority`, `clsx`, `tailwind-merge` | Required by shadcn/ui components | Writing dialogs and focus handling by hand | High accessibility risk |
| Lucide React | Icons | Custom SVGs | Unnecessary work |
| Decimal.js | Exact money rules | See TDR-03 | — |
| Zod | Input and stored-session validation | See TDR-05 | — |
| Recharts | Charts | See TDR-07 | — |
| `html2canvas-pro`, `jsPDF` | PDF export | See TDR-08 | — |
| Vitest, React Testing Library, `jsdom`, `user-event`, `jest-dom` | Tests (development only) | Jest | Separate configuration from Vite |
| `@vitest/coverage-v8` | Shows untested financial branches (development only) | No measurement | Gaps in critical logic could go unnoticed |
| ESLint, `typescript-eslint`, `eslint-plugin-react-hooks` | Finds type and hook mistakes (development only) | Biome | Less complete type-aware checks |
| Prettier | One automatic format (development only) | Formatting through ESLint | Slower and more configuration |

**Decision and rationale.** Use exactly this list. The Inter font is a file in `assets/`, not a package. There is no router, form library, state library, date library, or theme library: one wizard with nine inputs does not justify them.

**Trade-offs.** shadcn/ui code lives in the repository, so it is fully adjustable but must be maintained by the project.

**Risks and mitigations.** Dependency vulnerabilities or breaking changes → commit the lockfile and run `npm audit` before release. Bundle size → load the PDF libraries only when exporting.

**Consequences and limitations.** Any further dependency needs justification and approval. Packages that approved tools officially need to work, such as the React and Tailwind plugins for Vite, ESLint's base configuration, and type definitions, count as part of those tools. Exact versions are chosen at setup and fixed by the lockfile. TypeScript stays below 6.1 until `typescript-eslint` supports version 7.
