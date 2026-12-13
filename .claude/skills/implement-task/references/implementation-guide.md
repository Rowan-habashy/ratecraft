# Implementation Guide

Read the parts you are working on. Rules live in the linked documents and are not repeated; this guide points out what is easiest to get wrong in RateCraft.

1. [Where code goes](#1-where-code-goes)
2. [Components](#2-components)
3. [Hooks and state](#3-hooks-and-state)
4. [Rendering](#4-rendering)
5. [Financial logic](#5-financial-logic)
6. [User interface](#6-user-interface)
7. [Errors, storage, and privacy](#7-errors-storage-and-privacy)
8. [PDF export](#8-pdf-export)
9. [Tests](#9-tests)
10. [Simplicity check](#10-simplicity-check)

## 1. Where code goes

Sources: [source structure](../../../../docs/engineering/system-design/source-structure.md) · [dependency rules](../../../../docs/engineering/system-design/architecture.md#dependency-rules) · [naming](../../../../docs/engineering/engineering-standards/code-quality.md#typescript-and-code-quality)

- Search for an existing function, component, or constant before writing one.
- `helpers/` never imports React, application state, or schemas.
- If a file seems to belong in two folders, it probably has two responsibilities.

## 2. Components

Source: [React components](../../../../docs/engineering/engineering-standards/react.md#react-components)

- One clear purpose, focused typed props, and no calculation, recommendation rule, limit, or storage access.
- Plan for every state that can really occur: waiting for input, error, empty, success.
- Extract a component for a real responsibility, reuse, or test benefit. A long but readable file is not a reason.
- It should be possible to render it in a test with props, or with the shared providers.

## 3. Hooks and state

Sources: [hooks](../../../../docs/engineering/engineering-standards/react.md#hooks) · [state](../../../../docs/engineering/engineering-standards/react.md#state-management) · [documented actions](../../../../docs/engineering/system-design/validation-and-state.md#state-and-navigation)

- Store input text. Derive validation, results, warnings, and recommendations.
- If an effect only sets state from other state, replace it with a calculation during rendering.
- Complete the dependency list; do not silence the rule.
- Clean up listeners, timers, and unfinished work.
- Reducers do not read storage, time, or random values, and do not calculate money.
- A custom hook needs stateful logic worth reusing or testing. A plain function belongs in `helpers/`.

## 4. Rendering

Source: [rendering performance](../../../../docs/engineering/engineering-standards/react.md#rendering-performance)

- Structure first: local state, separate contexts, one derivation of results per page, stable keys, and stable component types.
- Custom hooks do not prevent re-renders by themselves.
- Add `React.memo`, `useMemo`, or `useCallback` only with a reason you can state. Measure before and after if speed is the reason.
- Say "faster" only with measurements. Otherwise, describe what changed.

## 5. Financial logic

Sources: [financial rules](../../../../docs/PRDs/financial-rules.md) · [inputs and limits](../../../../docs/PRDs/terminology-and-inputs.md#inputs-and-limits) · [TDR-03](../../../../docs/TDRs/TDR-03-financial-precision-with-decimaljs.md) · [TDR-06](../../../../docs/TDRs/TDR-06-shared-financial-helper-functions.md) · [standards](../../../../docs/engineering/engineering-standards/code-quality.md#financial-logic)

- Implement the formula **as written**, including its single final division. A rearranged version can look equal and still be a cent wrong.
- Create Decimal values from text. Use only the shared configuration and rounding functions, where a rule says to.
- Compare exact values for recommendations, not displayed ones.
- A missing offer is absent. It is never zero.
- Simulation calls the same function with another offer. It never has its own version of a rule.
- Name the rule beside its code, such as `BR-11`.
- A formula that seems wrong is a question for the user, not something to correct.

## 6. User interface

Source: [Design System](../../../../docs/engineering/design-system/README.md)

- Use tokens and existing variants. If a value or pattern is missing, stop and ask; do not invent one.
- Customize new shadcn/ui components to the tokens before using them, including their default theme styles.
- Components never check which theme is active.
- Give every field a visible label and linked error. Move focus as the Design System describes.
- Check the result in a browser, in both themes and at 360 px. Reading the code is not a visual check.

## 7. Errors, storage, and privacy

Sources: [reliability and security](../../../../docs/engineering/engineering-standards/reliability-and-security.md) · [TDR-05](../../../../docs/TDRs/TDR-05-validation-with-zod-and-error-handling.md) · [session lifecycle](../../../../docs/engineering/system-design/validation-and-state.md#session-lifecycle)

- Validate at the edges, through the shared schemas and limits.
- Use try/catch only around browser storage and PDF creation, and always tell the user the result.
- Financial values never appear in logs, error messages, page addresses, or Local Storage.
- If the stored session structure changes, change its version and decide what happens to old data as documented.

## 8. PDF export

Sources: [PDF export](../../../../docs/engineering/system-design/pdf-export.md) · [PDF appearance](../../../../docs/engineering/design-system/themes-and-pdf.md#pdf-appearance)

- Load the libraries only on export, and only through the PDF helper.
- The automated test environment cannot show a PDF. Open the real file and look at every page.

## 9. Tests

Source: [testing standards](../../../../docs/engineering/engineering-standards/testing.md)

- Test what a user or caller can observe, and find elements by role and label.
- Financial tests include one cent either side of each boundary, the limits, and no offer.
- Use the real reducers, schemas, and helpers. Replace only what the test environment cannot do.
- A test that has never failed proves little. Check that it fails when the behavior is wrong.
- If a valid test fails after your change, the change is wrong until shown otherwise.

## 10. Simplicity check

Before adding a hook, context, generic type, wrapper, configuration option, or layer, name the approved need it serves **today**. If there is none, write the direct version ([avoid overengineering](../../../../docs/engineering/engineering-standards/principles.md#avoid-overengineering)).
