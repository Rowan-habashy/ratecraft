# Code Quality, Financial Logic, and Dependencies

[← Engineering Standards index](README.md)

## TypeScript and code quality

### Types: must

1. Use strict mode, plus checks for unsafe indexed access and unused code.
2. Do not use `any`. Use `unknown` for data from outside, such as stored text, and narrow it with a schema.
3. Do not use type assertions or non-null assertions to silence errors. Allowed: `as const`, and a documented gap in a library's types.
4. Represent missing values explicitly. An absent offer is absent, never `0`, an empty object, or `NaN`.
5. Use a set of named outcomes, such as the three recommendations, instead of free text, and make the compiler check that all are handled.
6. Type financial values as Decimal and input drafts as text. Native numbers appear only for chart geometry.
7. Let TypeScript infer obvious local types. State the types of exported functions and props.

Avoid generic types unless at least two real types use them. Do not create an interface for something with one shape and one use.

### Naming and files

| Item | Convention | Example |
| --- | --- | --- |
| Component file and name | PascalCase | `ReportPage.tsx` |
| Hook | camelCase, starts with `use` | `useFinancialResults.ts` |
| Other files and folders | kebab-case | `browser-storage.ts` |
| Functions and variables | camelCase; functions start with a verb | `calculateOfferResults` |
| Yes/no values | `is`, `has`, or `can` | `hasOffer` |
| Types | PascalCase, no prefix | `PricingResults` |
| Constants | UPPER_SNAKE_CASE for fixed values | `INPUT_LIMITS` |
| Tests | Same name with `.test` | `calculations.test.ts` |

shadcn/ui files keep their generated names. Use the [PRD terms](../../PRDs/terminology-and-inputs.md#terminology) for financial concepts: "estimated project price", not "quote" or "total".

### Code: must

1. Functions do one thing, return early, and avoid deep nesting. If a function needs sections explained by comments, split it.
2. No unexplained numbers or repeated text values. Limits, keys, and versions come from `constants/`; visual values come from design tokens.
3. Comments explain **why**: a rule ("single division, see TDR-03"), a browser problem, or an exception. They do not repeat the code.
4. Imports are ordered: libraries, application folders, then files nearby. They follow the [import rules](../system-design/architecture.md#dependency-rules).
5. No unused code, commented-out code, unused dependencies, or leftover debugging. Unfinished work is not marked as done.
6. **ESLint** with typescript-eslint and the React Hooks rules passes without warnings. **Prettier** alone decides formatting (OQ-19). A rule is disabled only for one line, with a reason.
7. ESLint also checks the two most important boundaries with its built-in import restrictions: `helpers/` does not import React, and only the PDF helper imports the PDF libraries, whether at the top of a file or on demand with `import()`.

## Financial logic

Rules are in the [PRD](../../PRDs/financial-rules.md#business-rules-and-formulas), and precision is in [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md). **Must:**

1. Every formula exists once, in the calculations helper. Every recommendation rule exists once, in the recommendation helper.
2. Name the rule in a comment beside its implementation, such as `BR-11`, so that code and PRD can be compared.
3. Functions are pure: validated Decimal values in, results out. No React, storage, dates, formatting, or text for users.
4. Use only the shared Decimal configuration and rounding functions, and only where a rule says to round.
5. Read limits only from `constants/`, and validate only through `schemas/`.
6. Never recalculate, adjust, or re-round a result in a hook, component, chart, or PDF.
7. A change to a formula starts with an approved PRD change, followed by updated reference examples, tests, and code, in that order.
8. If a value that should be impossible arrives, such as a zero divisor, stop with a clear error. Never return a guess.

## Dependencies

**Must**

1. Use the approved list in [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md). Anything else needs approval **before** it is installed.
2. A request states the problem, why existing tools or a little code are not enough, maintenance and security status, license, compatibility, and size.
3. Never have two libraries for the same job.
4. Commit the lockfile, `frontend/package-lock.json`, and install from it exactly.
5. Update deliberately, in a separate change, with all checks passing.
6. Remove a dependency as soon as nothing uses it.

**Known limit:** typescript-eslint does not yet support TypeScript 7, so TypeScript stays below 6.1 until it does. Checked 2026-12-13.
