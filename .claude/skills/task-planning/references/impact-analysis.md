# Impact Analysis and Synchronization

Read for steps 3, 4, 8, and 9.

1. [Detecting changes](#1-detecting-changes)
2. [Impact by document type](#2-impact-by-document-type)
3. [Choosing a classification](#3-choosing-a-classification)
4. [Updating documentation](#4-updating-documentation)
5. [Updating existing tasks](#5-updating-existing-tasks)

## 1. Detecting changes

Before creating or changing tasks, find out whether the documentation moved since related tasks were planned.

- **With Git:** compare the source revision recorded in each task with the current one (`git log` and `git diff` on `docs/`), and include uncommitted changes.
- **Without Git:** compare the content each task relies on (its identifiers, criteria, and linked sections) with the current documents.
- Do not rely on file modification times alone. They change without content changing, and they do not say what changed.

Describe each change as "identifier: before → after". Then search `docs/` for that identifier to find everything that depends on it, including tasks.

## 2. Impact by document type

Consider each category separately. A request that looks purely visual can still affect a story or the PDF.

| Category | Location | Affected when the request changes |
| --- | --- | --- |
| **Product** | `docs/app-roles.md`, `docs/jobs-to-be-done.md`, `docs/user-stories.md`, `docs/PRDs/` | Roles, jobs, stories, acceptance criteria, functional or non-functional requirements, formulas, recommendation rules, limits and validation, workflows, edge cases |
| **Technical decisions** | `docs/TDRs/` | Technology, React architecture, state, calculation or validation strategy, theming, browser storage, charts, PDF, testing, performance, security, privacy, dependencies |
| **System design** | `docs/engineering/system-design/` | Application structure, component responsibilities and dependencies, shared components, hooks, contexts, helpers, schemas, data flow, boundaries, C4 context |
| **Design System** | `docs/engineering/design-system/` | Tokens, themes, colors, typography, spacing, shared components and states, responsive behavior, accessibility, charts, PDF appearance, interaction patterns |
| **Engineering Standards** | `docs/engineering/engineering-standards/` | A rule that applies to all work, not only this request |

Points that are easy to miss:

- **Formulas, rounding, or limits** usually affect examples in the stories, invariants, and tests, as well as the rule. Recalculate every affected example exactly; do not estimate.
- **A new technical decision** needs alternatives, rationale, trade-offs, and consequences, and then approval.
- **A new stored value** affects the privacy criteria and storage decisions.
- **A new or changed report element** affects the PDF and both themes.
- **The C4 diagram** changes only when people or external systems change.
- **Engineering Standards** are not relaxed to make one task easier. If a standard is wrong in general, propose that separately.

## 3. Choosing a classification

| Classification | Use when |
| --- | --- |
| No Change Required | The approved content already covers the request |
| Update Required | The topic belongs to an existing document |
| New Document Required | A distinct responsibility has no home. This is rare; one exception is a new TDR, which always gets its own file |
| Supersede Required | An approved decision is replaced. Keep the old one, marked with what replaced it and when |
| Blocked — Requires Clarification or Approval | The right change depends on an unanswered question or missing approval |

## 4. Updating documentation

Apply approved changes in this order, because later documents depend on earlier ones:

1. App Roles and Jobs To Be Done
2. User Stories and acceptance criteria
3. PRDs
4. TDRs
5. System design, including the C4 context
6. Design System
7. Engineering Standards
8. Indexes, traceability table, and links

Rules:

- Keep each fact in one place and link to it. Follow the style and format of the document being changed.
- New items get the next free identifier of their type. Never renumber or reuse.
- Record approved decisions where the project keeps them: product, experience, and open-question decisions in `docs/PRDs/decisions.md`, and technical decisions in a TDR. Include the approval date and the alternatives not chosen.
- When an approved decision is replaced, mark it as replaced; do not delete it.
- New stories start as "Not implemented". Planning never changes implementation status.
- Afterwards, search for the old wording, value, or identifier to find places that still use it.

## 5. Updating existing tasks

| Current status | If an approved change affects it |
| --- | --- |
| Planned | Update it in place. If a blocking question appears, set it to Blocked |
| Blocked | Update it. Set it to Planned when nothing blocking remains |
| Ready | Update it and set it to Planned, because it was groomed against content that has changed. Tell the user that it needs grooming again |
| In Progress | Do not rewrite it without asking. Tell the user what changed and agree whether to adjust it or add a follow-up |
| Completed | Never edit its content. Propose a follow-up task that links back to it |
| Superseded | Leave it as a record |

- Identifiers never change. When splitting, keep the original identifier for the main part and give new ones to the rest.
- If a task is no longer needed, set it to Superseded with the reason and replacement. Ask first.
- When updating, revise the whole task: scope, steps, references, dependencies, criteria, tests, and source revision. A task with only its criteria updated contradicts itself.
- Check tasks that depend on the changed one.
- Update the index in the same step.
