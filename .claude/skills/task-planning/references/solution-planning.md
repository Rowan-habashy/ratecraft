# Solution Planning

Read for steps 6 and 7. These are questions to ask while planning. The rules themselves live in the linked documents and are not repeated here.

## Task boundaries

| Split when | Keep together when |
| --- | --- |
| Parts can be completed and verified separately | One part has no value or test without the other |
| Parts have different risks, such as formulas and layout | The split would only follow folders, such as "types" and then "constants" |
| One part unblocks several others | The pieces are a few small changes for one outcome |
| Reviewing it at once would be unreasonable | — |

- Tests belong to the task that builds the behavior, not to a separate "write tests" task.
- Put unproven technical risk early. Documents mark decisions that need early verification; look for them in the TDR index.
- Order by real need: a task depends on another only when it cannot be completed or verified without it.

## Architecture and React

Sources: [dependency rules](../../../../docs/engineering/system-design/architecture.md#dependency-rules) · [source structure](../../../../docs/engineering/system-design/source-structure.md) · [React standards](../../../../docs/engineering/engineering-standards/react.md)

- Which existing page, component, hook, helper, schema, type, or constant is responsible? Reuse it before proposing a new one.
- Who owns each piece of state? Is it local, shared, or derived? Derived values are not stored.
- Which actions and transitions are involved, including reset, recovery, and simulation?
- What does browser storage need, and what happens when it fails?
- Could this cause noticeable repeated rendering, unnecessary effects, or broad context updates? Plan the structural solution first.
- Is anything heavy and rarely needed, and so worth loading later?
- For every proposed hook, context, abstraction, or memoization: what is the specific reason? If there is none, leave it out.

## Financial logic

Sources: [financial rules](../../../../docs/PRDs/financial-rules.md) · [inputs and limits](../../../../docs/PRDs/terminology-and-inputs.md#inputs-and-limits) · [financial logic standards](../../../../docs/engineering/engineering-standards/code-quality.md#financial-logic)

- Which rules (BR) and invariants (INV) apply? Name them in the task.
- Does existing helper logic already cover it? Formulas have one home, outside UI components.
- Which boundaries matter: one cent either side, zero, smallest, largest, no offer, negative results?
- Does anything change an approved formula, rounding rule, or limit? Then it is a documentation change that needs approval first.

## Interface

Sources: [Design System](../../../../docs/engineering/design-system/README.md) · [review checklist](../../../../docs/engineering/design-system/accessibility-and-review.md#review-checklist)

- Which existing components, variants, tokens, and patterns apply? A missing one is a Design System change that needs approval.
- Which states can occur: waiting for input, error, empty, success, disabled, busy?
- What is needed for keyboard, focus, screen readers, small screens, and both themes?
- Does it appear in the report, and therefore in the PDF?

## Errors, security, and privacy

Source: [reliability and security standards](../../../../docs/engineering/engineering-standards/reliability-and-security.md)

- What can fail, what does the user see, and what stays safe?
- Is any financial value stored, logged, or sent somewhere new?

## Testing

Sources: [testing standards](../../../../docs/engineering/engineering-standards/testing.md) · [test levels](../../../../docs/engineering/system-design/testing-and-traceability.md#testing)

Choose what fits the task's complexity and risk. Every acceptance criterion needs a method, and not every task needs every type.

| Changed | Usually verified by |
| --- | --- |
| Calculation, rounding, recommendation | Unit tests with documented examples, boundaries, and invariants |
| Schema or limit | Unit tests just inside and just outside |
| Reducer or session | State transition tests; recovery and failure tests |
| Custom hook | Through a component that uses it, or alone if reused |
| Component or page | Interaction tests by role and label |
| Journey across screens | Integration test |
| Defect | Regression test that fails before the fix |
| Appearance, accessibility, browser, PDF, or speed | Recorded manual check |

## Writing acceptance criteria

A criterion is measurable when two people checking it would reach the same answer.

- Weak: "The price is calculated correctly."
- Strong: "With the reference inputs, the estimated project price is $2,463.15 (AC-03.1)."

Use documented examples and identifiers. If a needed expected value does not exist in the documentation, derive it exactly from the approved rules and say so. If the rules do not determine it, that is an open question.
