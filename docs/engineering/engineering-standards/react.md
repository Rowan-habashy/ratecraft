# React Standards

[← Engineering Standards index](README.md)

## React components

**Must**

1. Use function components with one clear purpose, describable without "and". The only exception is the application error boundary, which React requires to be a class (OQ-27).
2. Have typed props that contain only what is needed. Prefer specific names, such as `isSimulated`, over general ones such as `mode`.
3. Contain no financial formulas, recommendation rules, limits, or storage access.
4. Be renderable in a test with props alone, or with the documented providers.
5. Have no side effects while rendering. The same props and state give the same output.
6. Use Design System components, tokens, states, and [accessibility rules](../design-system/accessibility-and-review.md#accessibility-and-keyboard).
7. Handle every state that can occur: waiting for input, error, empty, and success, following the [feedback patterns](../design-system/components.md#feedback-states).
8. Be defined at the top level of a file, never inside another component.

**When justified**

| Extract a component when | Keep it together when |
| --- | --- |
| It has its own responsibility or state | It would only move markup to another file |
| It is used in more than one place | It might be reused one day |
| It can be tested meaningfully alone | It would need many props passed straight through |
| It separates frequently changing parts from expensive ones | The file is long but easy to read |

Pages connect state to components. Most other components receive values and callbacks through props. If a component needs several yes/no props to select its appearance, split it into variants or compose it.

## Hooks

| Hook | Use for | Do not use for |
| --- | --- | --- |
| `useState` | State of one component: an open dialog, a visited field | Values that can be calculated; the pricing session |
| `useReducer` | The shared session, or local state whose values change together | A single yes/no value |
| `useContext` | Reading shared state, through the provided session and theme hooks | Avoiding one level of props |
| `useEffect` | Connecting to something outside React: storage, device theme, focus, page title | Calculating values, copying state, reacting to user actions |
| `useMemo` | Expensive calculations, or a stable value that a memoized child or effect depends on | Simple expressions |
| `useCallback` | A function passed to a memoized child or used in an effect | Every event handler |
| `useRef` | Access to a page element, or a value that does not affect rendering | Values shown on screen |
| Custom hook | Stateful logic used in several places or worth testing alone | Wrapping a plain function. That belongs in `helpers/` |

**Must**

1. Follow the Rules of Hooks. The React Hooks lint rules are errors, not warnings.
2. List all dependencies. Never silence the dependency rule; change the code so that the list is correct.
3. Prevent outdated values: use the functional form when new state depends on old state, and read current values inside effects.
4. Clean up everything an effect starts: listeners, timers, and unfinished work such as PDF creation.
5. Calculate derived values during rendering. An effect that only sets state from other state is a defect.
6. Respond to user actions in event handlers, not in effects that watch for a change.
7. Name custom hooks after what they provide, such as `useFinancialResults`, and give them one responsibility.

React Strict Mode is enabled during development to expose impure rendering and missing cleanup.

## Rendering performance

**Strategy:** correct first, then simple, then fast where measurement shows a need. A re-render is not a problem by itself. A noticeable delay is. The targets are in [NFR-05](../../PRDs/requirements.md#non-functional-requirements).

### Structure first

These prevent most unnecessary work without memoization. **Must:**

1. Keep state in the lowest component that needs it. Only the pricing session and theme are global.
2. Never store what can be derived, and never store the same fact twice.
3. Keep contexts separate: **session state**, **session dispatch**, and **theme** (OQ-23). Components that only send actions use the dispatch context and do not re-render when inputs change.
4. Give providers stable values. Dispatch is already stable; a new object is created only when its content changes.
5. Derive financial results once per page through the results hook, and pass them down.
6. Avoid chains in which one update triggers another. One user action is one dispatched action.
7. Use stable keys from the data, such as a field name. Never use random values, and use positions only for lists that never change.
8. Do not change a component's key or type to refresh it, except to reset its local state deliberately.
9. Load the PDF libraries only when the user exports.

### Optimize by evidence

React Compiler is not used (OQ-24), so each optimization is a visible decision.

| Technique | Use when | Do not use when |
| --- | --- | --- |
| `React.memo` | Profiling shows that a component re-renders often, with equal props, at a noticeable cost. Charts are the most likely case | The component is small, or its props are new on every render |
| `useMemo` | Deriving financial results, chart data passed to a memoized chart, or a provider value | Formatting a number or joining text |
| `useCallback` | The function goes to a memoized child or into an effect | Nothing depends on its identity |
| Lazy loading | A large part is needed rarely: PDF export | It delays the first screen or adds flicker |
| Splitting a context | Profiling shows that unrelated parts re-render together | The theme, state, and dispatch split is already enough |
| Delaying updates while typing | Typing is measurably slow | Results already meet the target. Delay announcements to screen readers instead |

**Steps for a suspected problem:** reproduce it in a production build → record it with React DevTools Profiler → find the cause → try a structural fix → memoize if still needed → measure again. Keep the change only if it helps, and state the result in the review.

**Charts:** create their data from results, not inside the chart; keep it stable while results are unchanged; keep animation as defined in the Design System.

**Bundle:** check the build output when a dependency is added. Import only what is used. Anything needed only for export stays out of the initial download.

**Never:** trade financial accuracy for speed, round early, cache results beyond the current inputs, or replace Decimal.js with native numbers.

## State management

| Kind of state | Where it lives |
| --- | --- |
| Screen, input text, simulated offer | Session reducer in `context/` |
| Theme choice | Theme provider in `context/` |
| Dialog open, field visited, export progress | The component or hook that uses it |
| Validated inputs, results, recommendation, warnings | Nowhere: always derived |

**Must**

1. The reducer is pure: no storage, dates, randomness, or calculations of money. It returns new state and never changes the old state.
2. Actions describe what happened, such as "input changed", and match the [documented actions](../system-design/validation-and-state.md#state-and-navigation).
3. Unknown actions are type errors. Impossible transitions leave the state unchanged.
4. Only the provider writes to Session Storage, after state changes. It restores the session once, when the app opens.
5. Reset returns the complete initial state in one action. Fields are not cleared one by one.
6. The theme never depends on the session, or the session on the theme.

**When justified:** passing props through two or three components is normal. Use composition before adding a context. A new provider needs state that distant components genuinely share.
