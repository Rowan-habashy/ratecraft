# TDR-04 — State with Context, useReducer, and Session Storage

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** FR-06, FR-08, NFR-04 · **Decisions:** UX-01 to UX-04, OQ-07, OQ-09

**Context and problem.** The wizard, report, and simulator share one small session. It must survive a refresh, reset predictably, and keep simulation data separate.

| Alternative | For | Against |
| --- | --- | --- |
| **Context with useReducer** | Built in; all changes are explicit, testable actions | Every consumer re-renders on change |
| State in each component | Simplest | Data is lost or duplicated between screens |
| Redux Toolkit or Zustand | Better tools, selective updates | Extra dependency for nine inputs |

| Storage | For | Against |
| --- | --- | --- |
| **Session Storage** | Survives refresh, limited to one tab, removed with it | Can be blocked; readable by scripts on the same page |
| Local Storage | Survives closing the browser | Leaves financial data behind; used only for the theme choice (TDR-10) |
| Memory only | Nothing stored | Work is lost on refresh |

**Decision and rationale.** Keep one reducer with the current screen, inputs as typed, and simulated offer. Results are derived, never stored, so they cannot become outdated. The same data is saved to Session Storage with a format version. The screen is part of state; there is no router.

The provider and reducer are in `context/`; components reach them through hooks. State and dispatch use separate contexts, so components that only send actions do not re-render when inputs change (OQ-23). React Compiler is not used; memoization needs a reason (OQ-24).

**Trade-offs.** Without a router, the browser Back button leaves the app and steps have no addresses. In return, no invalid step can be opened directly.

**Risks and mitigations.** Stored data is damaged or outdated → it is validated on load and discarded if unrecognized. Storage is blocked or full → errors are caught and the app continues with a notice. Re-rendering affects speed → calculations are small, and results are reused until an input changes.

**Consequences and limitations.** One session per tab. A duplicated tab starts with a copy that then develops separately. Some browsers restore Session Storage when a closed tab is reopened, so Cancel and Start over remove the data explicitly.
