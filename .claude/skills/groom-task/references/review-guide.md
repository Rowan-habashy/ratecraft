# Review Guide

Questions for steps 4 to 8. Use the parts that apply. The rules live in the linked documents; this guide only says what to look for.

1. [Stale planning](#1-stale-planning)
2. [Product](#2-product)
3. [Architecture and code](#3-architecture-and-code)
4. [React and rendering](#4-react-and-rendering)
5. [Financial logic](#5-financial-logic)
6. [Design](#6-design)
7. [Engineering standards](#7-engineering-standards)
8. [Impact](#8-impact)
9. [Testing](#9-testing)
10. [By task type](#10-by-task-type)

## 1. Stale planning

- Requirements, criteria, or numerical examples that differ from the current documents
- Steps that name files, components, or functions that have moved or do not exist
- Steps that are missing, impossible, or already done
- Decisions that were replaced
- New constraints, such as a changed standard or limit
- Dependencies whose status or result changed
- Criteria without a verification method

## 2. Product

Sources: [PRD index](../../../../docs/PRDs/README.md) · [User Stories](../../../../docs/user-stories.md)

- Does the problem still exist? Who has it, and which job does it serve?
- Can two people read the expected behavior differently?
- Are errors, empty states, no offer, negative results, and limits covered where they matter?
- Do the criteria cover the cited source criteria? Is one missing, or stronger than approved?
- Is anything in scope that no requirement asks for?
- Do role, job, story, requirement, and task criteria still connect?

## 3. Architecture and code

Sources: [architecture](../../../../docs/engineering/system-design/architecture.md) · [source structure](../../../../docs/engineering/system-design/source-structure.md) · [TDR index](../../../../docs/TDRs/README.md)

- Do the steps match how the code really works now?
- Is each responsibility in the right folder, with imports in the approved direction?
- Is something existing being rebuilt?
- Is validation at the edges, and does each possible failure have a defined result?
- Could this break existing behavior? What protects it?
- Is the plan simpler than its alternatives? Propose another approach only when no approved decision covers it.

## 4. React and rendering

Source: [React standards](../../../../docs/engineering/engineering-standards/react.md)

- Does each component have one clear responsibility and focused, typed props?
- Is state owned by the lowest component that needs it? Is anything stored that could be derived?
- Does any planned effect only copy or calculate state?
- Does each custom hook, context, or abstraction have a stated reason?
- Are transitions predictable, including reset, recovery, and simulation?

For rendering, look for broad context updates, chains of updates, unstable values passed to memoized parts, repeated calculation of results, costly charts, accidental remounting, and heavy code loaded too early.

Prefer a structural correction. Suggest memoization, splitting, or lazy loading only with a meaningful benefit, and say whether the problem is **measured** or a **potential risk**. A possible extra re-render is not a finding by itself.

## 5. Financial logic

Sources: [financial rules](../../../../docs/PRDs/financial-rules.md) · [inputs and limits](../../../../docs/PRDs/terminology-and-inputs.md#inputs-and-limits) · [TDR-03](../../../../docs/TDRs/TDR-03-financial-precision-with-decimaljs.md) · [TDR-06](../../../../docs/TDRs/TDR-06-shared-financial-helper-functions.md)

- Are the right rules and invariants cited, and are formulas unchanged?
- Does calculation stay in the shared helpers, with one source for each rule?
- Are precision, the order of division, and rounding direction respected?
- Are the boundaries included: one cent either side, limits, zero, no offer, negative?
- Do original and simulated results stay separate while using the same logic?
- Are expected amounts taken from the documentation? Recalculate exactly if they look doubtful.

## 6. Design

Source: [Design System](../../../../docs/engineering/design-system/README.md)

- Do existing components, variants, patterns, and tokens cover it?
- Are all states that can occur planned, in both themes and from 360 px?
- Are keyboard, focus, and announcements defined?
- If it appears in the report, is its PDF version considered?
- A missing token, component, or pattern is a question, not something to invent.

## 7. Engineering standards

Source: [Engineering Standards](../../../../docs/engineering/engineering-standards/README.md)

Check the plan against the Must rules that apply, and cite the section when one is broken. Pay most attention to unnecessary abstraction, duplicated rules, hidden missing values, new dependencies, and financial data in logs or storage.

## 8. Impact

Follow the effects outward from the changed part. In RateCraft, these links are easy to miss:

| A change to | Can also affect |
| --- | --- |
| A calculation or limit | Wizard, report, simulator, PDF, recommendation, stored sessions, documented examples |
| A report section | PDF, both themes, pricing-only report |
| Session structure | Recovery of sessions stored in the old format |
| A shared component or token | Every screen that uses it, and contrast |
| An input | Validation, reset of the simulation, recovery |

Skip areas that clearly have no connection.

## 9. Testing

Sources: [testing standards](../../../../docs/engineering/engineering-standards/testing.md) · [test levels](../../../../docs/engineering/system-design/testing-and-traceability.md#testing)

- Does every criterion have a method that could actually fail?
- Is critical financial behavior covered automatically, with boundaries and invariants?
- Can existing tests be extended? Which of them protect current behavior?
- Are tests about visible behavior, without unnecessary replacements or repetition?
- Are the needed manual checks named: accessibility, browsers, PDF, themes, performance?
- Does each planned component allow testing with its real providers?

## 10. By task type

| Type | Confirm in particular |
| --- | --- |
| New feature | An approved requirement supports it |
| Bug fix | It can be reproduced or explained from code; expected behavior comes from documentation; a regression test is planned |
| Refactoring, technical debt | Behavior that must not change is named and protected by tests; the benefit is concrete |
| UI/UX | It follows the Design System, or an approved change to it |
| Financial | Section 5, completely |
| Performance | There is a measurement or a clear target, and a way to compare afterwards |
| Accessibility | The affected criterion and how it will be checked are stated |
| Security and privacy | What is protected, from what, and how that is verified |
| Testing | The risk it covers, not only a percentage |
| Initialization | The setup matches approved tools and versions; success can be shown by running the checks |
