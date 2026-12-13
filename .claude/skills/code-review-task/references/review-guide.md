# Review Guide

Use the sections that the change touches. Rules live in the linked documents; this guide says where defects tend to hide. The base list is the project's [review checklist](../../../../docs/engineering/engineering-standards/quality-gates.md#review-checklist).

1. [Function and journeys](#1-function-and-journeys)
2. [Financial correctness](#2-financial-correctness)
3. [Architecture and principles](#3-architecture-and-principles)
4. [Components](#4-components)
5. [Hooks and state](#5-hooks-and-state)
6. [Rendering and performance](#6-rendering-and-performance)
7. [TypeScript and code quality](#7-typescript-and-code-quality)
8. [Design](#8-design)
9. [Accessibility](#9-accessibility)
10. [Security and privacy](#10-security-and-privacy)
11. [Errors and reliability](#11-errors-and-reliability)
12. [Tests](#12-tests)
13. [Dependencies and complexity](#13-dependencies-and-complexity)

## 1. Function and journeys

Sources: [User Stories](../../../../docs/user-stories.md) · [workflows](../../../../docs/PRDs/workflows-and-report.md)

- Try the awkward order: go back, change an earlier input, refresh, reset, and continue.
- Check both report types, with and without an offer.
- Check that reset and recovery leave nothing old behind.
- Which existing screens use what changed? Test one of them.

## 2. Financial correctness

Sources: [financial rules](../../../../docs/PRDs/financial-rules.md) · [inputs and limits](../../../../docs/PRDs/terminology-and-inputs.md#inputs-and-limits) · [TDR-03](../../../../docs/TDRs/TDR-03-financial-precision-with-decimaljs.md) · [TDR-06](../../../../docs/TDRs/TDR-06-shared-financial-helper-functions.md)

Compare formula and code term by term, including the order of operations, the single division, and the rounding direction.

Calculate independently, with exact fractions or decimals:

- The documented reference example
- Smallest and largest inputs, and a very large result
- Zero where allowed, negative where rejected, and fractional hours
- Commission at its limits
- One cent below, at, and above the minimum price and break-even
- A result that lies between two cents, and negative earnings

Then look for:

- Ordinary number arithmetic, or conversion to a number before calculation or comparison
- Comparison of rounded values
- A missing offer treated as zero
- A second copy of a formula, limit, or threshold in a component, hook, chart, or export
- Simulation changing original data
- Chart or PDF values that were calculated again

## 3. Architecture and principles

Sources: [dependency rules](../../../../docs/engineering/system-design/architecture.md#dependency-rules) · [source structure](../../../../docs/engineering/system-design/source-structure.md) · [principles](../../../../docs/engineering/engineering-standards/principles.md#principles-in-practice)

- Check imports in changed files against the allowed directions.
- Is business logic in a component, or React in a helper?
- Was something existing rebuilt?
- Report a broken principle only with its consequence: what becomes wrong, harder to change, or untestable?
- Do not ask for enterprise layers, services, or repositories.

## 4. Components

Source: [React components](../../../../docs/engineering/engineering-standards/react.md#react-components)

- Can its purpose be said in one sentence? Can it be rendered in a test without much preparation?
- Is it split too far, with wrappers that only pass props along?
- Are waiting, error, empty, and success states handled where they can occur?
- Recommend extraction only for a real gain in responsibility, reuse, or testing.

## 5. Hooks and state

Sources: [hooks](../../../../docs/engineering/engineering-standards/react.md#hooks) · [state](../../../../docs/engineering/engineering-standards/react.md#state-management) · [validation and state](../../../../docs/engineering/system-design/validation-and-state.md)

- Read every effect: which external system does it synchronize with? If none, it is probably derived state.
- Check dependency lists by reading the values used, and look for silenced rules.
- Can a callback use old values? Is everything that starts also cleaned up, including when effects run twice in development?
- Are results stored where they could become outdated?
- Do reducers change their input, read storage, or use time?
- Does each custom hook or context earn its place? Would a plain function do?
- Is only allowed data in each browser storage?

## 6. Rendering and performance

Source: [rendering performance](../../../../docs/engineering/engineering-standards/react.md#rendering-performance)

- Look for components defined inside components, keys based on position in changing lists, provider values that are new on each render with many consumers, effects that trigger each other, repeated calculation of the same result, and heavy libraries in the first load.
- Use of context, an inline callback, or missing memoization is **not** a defect by itself.
- Call it confirmed only with a measurement or a visible effect. Otherwise it is a potential risk.
- Question memoization without a stated reason, too.

## 7. TypeScript and code quality

Source: [code quality](../../../../docs/engineering/engineering-standards/code-quality.md)

- Search the change for `any`, `as`, `!`, `@ts-`, `eslint-disable`, `console`, `TODO`, and unexplained numbers.
- Is missing data visible in the types and handled by callers?
- Is strict configuration unchanged?
- Are comments true, and do they explain why?

## 8. Design

Sources: [Design System](../../../../docs/engineering/design-system/README.md) · [checklist](../../../../docs/engineering/design-system/accessibility-and-review.md#review-checklist)

- Search the change for color values, arbitrary sizes, and theme checks in components.
- View it in both themes and at 360 px, with long values and errors visible.
- Do similar elements behave as they do elsewhere?
- If the report changed, open the real PDF and look at each page.
- If the application cannot be viewed, mark the visual checks as Not Executed.

## 9. Accessibility

Source: [accessibility](../../../../docs/engineering/design-system/accessibility-and-review.md)

- Complete the changed journey with only the keyboard. Is focus visible, logical, and moved as designed?
- Do fields have labels, and are errors linked and announced?
- Does meaning survive without color? Do charts have a text alternative?
- Is contrast sufficient in both themes?
- State which screen readers were used, or that none were.

## 10. Security and privacy

Source: [security](../../../../docs/engineering/engineering-standards/reliability-and-security.md)

- Search for logging, network requests, raw HTML insertion, and page address changes.
- Is restored data validated before use?
- Could financial values reach Local Storage, errors, logs, or an outside service?
- Is there any tracking, secret, or remote resource?
- Do not ask for backend protection; the application has no backend.

## 11. Errors and reliability

Sources: [reliability](../../../../docs/engineering/engineering-standards/reliability-and-security.md) · [TDR-05](../../../../docs/TDRs/TDR-05-validation-with-zod-and-error-handling.md)

- Follow each failure: storage unavailable or damaged, PDF or library loading failed, unexpected rendering error.
- Does the user learn what happened and what to do, with their work kept?
- Is an error swallowed, or is try/catch used where nothing can fail?
- Could invalid input still show a believable result?

## 12. Tests

Source: [testing standards](../../../../docs/engineering/engineering-standards/testing.md)

- For each important test, ask: **which realistic defect would make it fail?** If none, it proves nothing.
- Do expected amounts come from the documentation, or from running the code?
- Are the important boundaries present, on both sides?
- Were tests removed, skipped, loosened, or given a replacement for the thing being tested?
- Does a fixed defect have a regression test?
- Simple visual components do not each need a test.

To check whether a test catches a defect, reason about it, or experiment in a temporary copy outside the project. Never alter the project itself.

## 13. Dependencies and complexity

Sources: [TDR-02](../../../../docs/TDRs/TDR-02-technology-stack-and-dependencies.md) · [avoid overengineering](../../../../docs/engineering/engineering-standards/principles.md#avoid-overengineering)

- Compare `frontend/package.json` and the lockfile beside it with the approved list. Is anything new, unused, or inconsistent?
- What can be removed while still meeting the requirement? That is often the most useful finding.
- A dependency security check contacts the package registry. Report known problems that affect this application, and distinguish those that cannot be reached.
