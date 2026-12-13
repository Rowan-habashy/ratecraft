# Engineering Principles

[← Engineering Standards index](README.md)

## Principles in practice

| Principle | In RateCraft, this means | It does not mean |
| --- | --- | --- |
| **Single responsibility** | A component shows one thing; a helper answers one question; a hook manages one concern | One function per file |
| **Open for extension** | A new recommendation display or chart is a new component, not another flag in an existing one | Plug-in systems or configuration for imagined needs |
| **Substitution** | A component that wraps a button or field still behaves like one: same events, focus, and disabled behavior | Class hierarchies |
| **Focused interfaces** | Pass a component only the values it uses, not the whole session | An interface for every function |
| **Dependency direction** | Components depend on plain results; helpers never depend on React | Dependency injection |
| **KISS** | Choose the version a new team member understands fastest | Avoiding necessary validation or tests |
| **DRY** | A business rule, limit, or design value exists once | Merging code that only looks similar. Wait for a third real use, unless it is a business rule |
| **YAGNI** | Build what an approved requirement needs | Ignoring known requirements |
| **Separation of concerns** | Calculation, recommendation, formatting, state, and display stay in their own folders | More layers |
| **Single source of truth** | Inputs are stored; everything else is derived | Copying values "for convenience" |
| **Composition** | Combine small components through props and children | Inheritance or components with many modes |
| **Cohesion and coupling** | Code that changes together is close together; parts share as little as possible | Splitting by line count |
| **Immutability** | Create new values; never change state, props, or arguments | Immutability libraries |
| **Defensive programming** | Check data where it enters: fields, storage, browser features | Rechecking the same value in every function |
| **Explicit behavior** | Inputs come through parameters and results through return values | Hidden defaults or side effects |
| **Fail fast, recover well** | A programming mistake stops immediately; a user or browser problem gets a helpful message | Catching everything |

## Avoid overengineering

The simplest solution that meets the requirement, and stays readable and testable, is the correct one.

**Do not add:** architectural layers, service classes, repositories, dependency injection, component factories, custom frameworks, event systems, or features outside the approved scope.

**Add only with a stated reason:** a context, custom hook, generic type, shared component, memoization, configuration option, or dependency.

Before adding an abstraction, answer:

1. Which approved requirement needs it today?
2. What becomes simpler for the next reader?
3. What happens if we do not add it?

If the answers are weak, write the direct version. Adding structure later is cheaper than removing the wrong one.

## Rationale and trade-offs

| Standard | Why | Trade-off |
| --- | --- | --- |
| Memoize by evidence (OQ-24) | Less code, fewer dependency mistakes | Some harmless re-renders remain |
| Separate state and dispatch contexts (OQ-23) | Simple protection against broad re-renders | One more small context |
| ESLint and Prettier (OQ-19) | Finds hook and type mistakes early; ends formatting debates | Extra development packages; TypeScript 7 must wait |
| 100% of branches and functions for financial and validation logic only (OQ-20, OQ-31) | Puts effort where mistakes cost most | No single overall number to report |
| Manual accessibility checks (OQ-21) | Finds real problems that tools miss; no dependency | Regressions are not caught automatically |
| One local command (OQ-22) | Works today, same for everyone | Relies on discipline until automation is approved |
| Criterion identifiers in test names | Traceability without a separate tool | Names are longer |
| Few custom hooks and contexts | Easier to follow | Some props pass through a component that does not use them |
| Strict completion rule | "Done" can be trusted | Tasks take longer to close |

OQ-19 to OQ-24 and OQ-27 were approved by the product owner on 2026-12-13. There are no open engineering questions.
