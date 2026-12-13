# T001 — Initialize the base React application

**Status:** Completed

## What

There is no application yet. Every later task needs a working, strictly checked project with the approved tools and folders.

**Expected outcome:** a new developer can install, start, check, and build RateCraft with documented commands, and sees a minimal page.

**In scope**

- Vite project with React and strict TypeScript, created in `frontend/` in the existing project folder
- Tailwind CSS, and shadcn/ui configuration pointed to the approved folders
- ESLint, Prettier, and Vitest with React Testing Library and coverage
- One command for all automated checks
- A minimal `App` that shows the name RateCraft
- `.gitignore`, pinned Node.js version, lockfile, and project README

**Out of scope**

- Design tokens, fonts, theme, and header: [T003](T003-design-foundation-and-themes.md)
- Git repository, GitHub, and Vercel: [T002](T002-publish-repository-and-hosting.md)
- Decimal.js, Zod, Recharts, and PDF libraries, and the packages that only shadcn/ui components need (Radix UI, `class-variance-authority`, `clsx`, `tailwind-merge`, Lucide): installed by the first task that uses them
- Any calculator behavior

## Why

All quality rules depend on this setup. Strict checks are cheap to start with and expensive to add later. Starting small also makes the first deployment easy to verify.

## How

1. Generate the Vite React and TypeScript starter in a temporary folder, and copy only the needed files to `frontend/`. Generating it directly in the project folder could offer to remove `docs/`, `.claude/`, and `transcripts/`. Leave out the demo content, the starter's icon, and every package that [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md) does not cover. The current starter contains Oxlint and TypeScript 7: replace them with ESLint and an allowed TypeScript version. RateCraft has no icon (OQ-18), so declare an empty one in `index.html`; otherwise the browser requests a missing file.
2. Choose current stable versions within the limits of [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), including its TypeScript limit. Pin Node.js 24, at least 24.15, which the current `jsdom` needs, both for local use and in `package.json`. Keep the lockfile; it is committed with the repository.
3. Turn on the strict TypeScript options listed in [Code quality](../engineering-standards/code-quality.md) explicitly. The starter does not include the check for unsafe indexed access.
4. Create only the folders that receive a file now, following [Source structure](../system-design/source-structure.md). Empty folders are not needed.
5. Set up Tailwind CSS and the shadcn/ui configuration so that components, the class-name helper, and hooks go to the approved folders. Choose its Radix UI form, because it also offers others. Add no shadcn/ui component and no class-name helper yet, because nothing would use them. Its setup may suggest extra packages, such as animation utilities: do not install any that are not approved.
6. Configure ESLint with typescript-eslint and the React Hooks rules as errors, type-aware rules, and the two import restrictions in [Code quality](../engineering-standards/code-quality.md), including on-demand imports of the PDF libraries. Configure Prettier separately.
7. Configure Vitest with `jsdom`, the shared setup in `frontend/src/tests/setup/`, storage cleanup between tests, and coverage. The 100% threshold for branches and functions applies only to the Decimal, calculation, recommendation, and schema files. Include all application files in the report, so that a financial file whose functions no test runs also fails. The threshold passes while these files do not exist yet.
8. Add the single check command in the order given by [quality gates](../engineering-standards/quality-gates.md#automated-checks), stopping at the first failure. Formatting covers only `frontend/`, so `docs/`, `.claude/`, and `transcripts/` are not reformatted.
9. Enable React Strict Mode, and render a minimal `App` with one accessible heading and one test.
10. Extend the root `.gitignore` with dependencies, build output, coverage, environment files, `.vercel/`, system files, and `.claude/settings.local.json`. Do not ignore `docs/`, `transcripts/`, `.claude/skills/`, or the lockfile.
11. Write a short README in the project root: purpose, requirements, commands, and a link to `docs/`.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md) | No Change Required | The tool list and version rules already decide the setup |
| [Source structure](../system-design/source-structure.md) | Update Required | Repository structure added with OQ-30 |
| [Quality gates](../engineering-standards/quality-gates.md) | Update Required | Names the command and its folder |
| Project README | New Document Required | Created by this task; commands have no other home |

**Approved changes made:** On 2026-12-13, after the first implementation, the owner decided to keep the application in `frontend/` (OQ-30). Paths in this task were updated; its purpose and tools are unchanged. On the same day, after the code review, the owner approved function coverage (OQ-31) and the check of on-demand PDF imports.

**Source revision:** Git history not available; reviewed on 2026-12-13, and compared again at grooming on the same day.

## References

- **Requirements:** NFR-07, NFR-08, NFR-09
- **Decisions:** OQ-09, OQ-18, OQ-19, OQ-20, OQ-22, OQ-24, OQ-30, OQ-31, [TDR-01](../../TDRs/TDR-01-frontend-only-conventional-react-application.md), [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-09](../../TDRs/TDR-09-automated-and-manual-testing.md)
- **System design:** [Source structure](../system-design/source-structure.md), [Architecture](../system-design/architecture.md#dependency-rules)
- **Engineering Standards:** [Code quality](../engineering-standards/code-quality.md), [Testing](../engineering-standards/testing.md), [Quality gates](../engineering-standards/quality-gates.md)
- **Related tasks:** [T002](T002-publish-repository-and-hosting.md) publishes the result

## Dependencies

- Node.js and npm on the development computer.

## Acceptance Criteria

- [x] **1.** After a clean install from the lockfile, the documented start command shows a page with the heading "RateCraft" and no console error.
- [x] **2.** One command runs formatting, linting, types, tests, and production build in that order, passes, and stops at the first failure.
- [x] **3.** TypeScript reports unsafe indexed access and unused code, and ESLint fails on a React import in `helpers/` and on a missing hook dependency.
- [x] **4.** Coverage below 100% of branches or functions in a Decimal, calculation, recommendation, or schema file fails the tests, even when no test uses the file; other files have no threshold.
- [x] **5.** `package.json` contains only packages covered by TDR-02, and none of the libraries listed as out of scope.
- [x] **6.** `App` renders its heading in an automated test found by role.
- [x] **7.** The README commands work exactly as written.
- [x] **8.** A shadcn/ui component added with the project configuration is created in `frontend/src/components/ui/`, in its Radix UI form.
- [x] **9.** `docs/`, `.claude/`, and `transcripts/` are unchanged by the setup and the check command, except for this task's own records.
- [x] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Install in a clean copy, start, and open the page | Manual |
| 2 | Run it; then confirm in a temporary copy that a deliberate fault in each step stops it | Manual |
| 3 | Try each in a temporary copy | Manual |
| 4 | In a temporary copy, add an untested financial file, and then an untested other file | Manual |
| 5 | Compare the list with TDR-02 | Manual |
| 6 | Component test | Component |
| 7 | Follow the README from the start | Manual |
| 8 | Add one component in a temporary copy, then discard the copy | Manual |
| 9 | Compare the folders with a copy made before the setup | Manual |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

**Blocking:** None.

**Non-blocking:** This task can be reviewed before a repository exists, but it can only become Completed after [T002](T002-publish-repository-and-hosting.md) publishes it. For this task, the checks for pull request and preview do not apply.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** current documentation by content, because Git history is not available. The project folder contains only `.claude/`, `docs/`, and `transcripts/`; there is no application code.
- **Main findings:**
  - *Confirmed:* current stable versions of all tools needed here install together without conflicts, with TypeScript 6.0.3, ESLint 10, Vite 8, and Vitest 5. The installed Node.js 24.16 meets their requirements.
  - *Confirmed:* the current Vite starter brings Oxlint and TypeScript 7, which are not approved, and lacks the check for unsafe indexed access.
  - *Confirmed:* coverage thresholds pass without financial files, fail for an untested financial file, and ignore an untested other file. The lint and type rules in criterion 3 report the intended faults.
  - *Confirmed:* Prettier without exclusions would report the documentation and skills.
  - *Confirmed:* the development server answers a request for a missing icon with an error, which could appear in the console.
  - *Potential risk:* generating the starter directly in this folder could remove existing files.
- **How it was checked:** package information from the npm registry, and a trial in a temporary folder outside the project. Nothing was installed in the project.
- **Changes made:** steps 1, 2, 3, 5, 6, 7, and 8 made precise; step for `.gitignore` added; criterion 4 clarified; criteria 8 and 9 added for parts of the scope that had no check. Scope is unchanged.
- **Decisions:** none needed.
- **Definition of Ready:** no check failed. Not applicable: P3 (no financial rule), TR4 (no predecessor), TR5 (no existing code), TR6 (no input or failure handling yet), and D4 (no state or hooks). TR3 covers the actual folder state.
- **Remaining:** for T003, not this task: the shadcn/ui tool now adds a package named `cn` instead of using `clsx` and `tailwind-merge`. It is not in TDR-02.

## Implementation Record

### 2026-12-13 (third entry) — READY_FOR_REVIEW

**Started from:** In Progress, returned from code review with CR-001 and CR-002. The owner approved both fixes on 2026-12-13.

**Summary:** untested functions in financial and schema files now fail the check, and only the PDF helper can import the PDF libraries, also on demand.

**Files**

| File | Change | Responsibility |
| --- | --- | --- |
| `frontend/vite.config.ts` | Modified | Requires 100% of functions as well as branches for the same files |
| `frontend/eslint.config.js` | Modified | Reports `import()` of the PDF libraries outside the PDF helper |

The approved rule was recorded first: OQ-31, TDR-09, the testing, code quality, and principles standards, and T001, T005, and T006.

**Decisions applied:** OQ-20, OQ-31, TDR-02

**Approved deviations:** None.

**Acceptance criteria:** 2, 3, and 4 were checked again and Passed. The others are not affected, because the application and its packages did not change. Criterion 10 is Not Executed: finalization confirms it.

**Tests added or updated:** None. Configuration was checked with faulty files in temporary copies.

**Commands run:** `npm run check` passed: 1 test passed, with formatting, linting, types, and build clean.

**Not executed:** as in the first entry.

**Self-review:** a comment was added to explain an unusual character in the lint pattern, and the checks were repeated.

**Handoff checklist:** as in the second entry.

**Limitations, open questions, and follow-ups:** an untested file that holds only constants has no functions or branches, so it still passes.

**For the reviewer:** both configuration files.

### 2026-12-13 (second entry) — READY_FOR_REVIEW

**Started from:** In Progress, with the first entry READY_FOR_REVIEW. A code review had begun but recorded no result. Git history not available; a copy was made before the move.

**Summary:** the application moved to `frontend/`. Its behavior, packages, and build output are unchanged. Paths in the first entry refer to the earlier location.

**Files**

| File | Change | Responsibility |
| --- | --- | --- |
| `src/`, `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, three `tsconfig` files, `components.json`, `.prettierrc.json` | Moved to `frontend/` | Application and tools. Only the comment in `src/styles/index.css` changed |
| `eslint.config.js`, `.prettierignore` | Moved and modified | No longer list folders that are outside `frontend/` |
| `README.md` | Modified | Structure, commands from `frontend/`, and hosting settings |
| `.gitignore`, `.nvmrc` | Unchanged in the root | Their rules also apply to `frontend/` |

**Decisions applied:** OQ-30, TDR-01, TDR-11

**Approved deviations:** location in `frontend/` instead of the project root, requested by the owner on 2026-12-13.

**Acceptance criteria:** 1 to 9 were checked again at the new location with the same methods, in clean copies with Node.js 24.16.0, and all Passed. Criterion 10 is Not Executed: finalization confirms it. For criterion 9, the documents and skills changed only for the move, and `transcripts/` is identical.

**Commands run**

| Command | Result |
| --- | --- |
| `npm --prefix frontend ci` | Installed from the unchanged lockfile; 0 vulnerabilities |
| `npm --prefix frontend run check` | Passed: formatting, linting, and types clean; 1 test passed; build created |

**Manual checks:** development page and production preview in the built-in Chromium browser: heading shown, no console errors.

**Not executed:** as in the first entry. Watch mode was not repeated, because its configuration did not change.

**Self-review:** no problems found. The check no longer covers the formatting of the root `README.md`, because it runs inside `frontend/`.

**Handoff checklist:** as in the first entry, with H10 now Passed.

**Limitations, open questions, and follow-ups:** as in the first entry.

**For the reviewer:** review the files in `frontend/`.

### 2026-12-13 — READY_FOR_REVIEW

**Started from:** Ready. Git history not available; the folder held only `.claude/`, `docs/`, and `transcripts/`, and a copy of them was made first. No existing checks to run.

**Summary:** RateCraft installs, starts, and builds, and shows its name. One command runs every automated check.

**Files**

| File | Change | Responsibility |
| --- | --- | --- |
| `package.json`, `package-lock.json`, `.nvmrc` | Created | Commands, approved packages, Node.js version |
| `index.html`, `src/main.tsx`, `src/App.tsx` | Created | Page, entry point with Strict Mode, heading |
| `src/styles/index.css` | Created | Loads Tailwind CSS |
| `vite.config.ts` | Created | Build, tests, and coverage thresholds |
| `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` | Created | Strict TypeScript and the `@/` import path |
| `eslint.config.js`, `.prettierrc.json`, `.prettierignore` | Created | Linting, import restrictions, formatting |
| `components.json` | Created | Folders and Radix UI form for shadcn/ui |
| `src/tests/setup/setup-tests.ts`, `src/tests/components/App.test.tsx` | Created | Shared test setup, and one test |
| `.gitignore`, `README.md` | Created | Ignored files; purpose and commands |

**Decisions applied:** TDR-01, TDR-02, TDR-09, OQ-09, OQ-18, OQ-19, OQ-20, OQ-22, OQ-24

**Approved deviations:** None.

**Details chosen within the plan**

- `components.json` was written by hand, because the shadcn/ui setup command installs packages outside TDR-02. Its style is `radix-vega`; the appearance is replaced by the Design System in T003.
- Prettier uses its default settings.
- Tailwind CSS scans only `src/`. Otherwise it would also read the documentation and add unused styles.
- `user-event` is approved but not installed, because no test uses it yet.

**Acceptance criteria**

All checks were made on 2026-12-13 with Node.js 24.16.0. "Copy" means a temporary copy outside the project.

| Criterion | Method | Actual result | Evidence | Status |
| --- | --- | --- | --- | --- |
| 1 | `npm ci` and `npm run dev` in a clean copy | Heading shown; no console error or failed request | Built-in Chromium 156 browser | Passed |
| 2 | One fault per step, each in its own copy | Passes without faults; each fault stopped the command at its own step | Exit codes and the steps reached | Passed |
| 3 | Faulty files in a copy | Unsafe index, unused variable, React import in `helpers/`, and missing hook dependency all reported | TS2322, TS6133, `no-restricted-imports`, `react-hooks/exhaustive-deps` | Passed |
| 4 | One untested file at a time in a copy | Decimal, calculation, recommendation, and schema files failed; a formatting file passed | Threshold errors and exit codes | Passed |
| 5 | Compared `package.json` with TDR-02 | 2 runtime and 18 development packages, all covered; none out of scope | `package.json` | Passed |
| 6 | Component test | Heading found by role and name | `App.test.tsx` | Passed |
| 7 | Ran every README command in a copy | All worked. Vitest runs once instead of watching when an AI agent starts it; in a simulated normal terminal it ran again after a change | Exit codes, terminal output, and both pages opened | Passed |
| 8 | Added the shadcn/ui button in a copy | Created in `src/components/ui/`, importing `radix-ui` | File content | Passed |
| 9 | Compared the folders with the first copy | Only this task and its index differ | Folder comparison | Passed |
| 10 | Definition of Done | Confirmed at finalization | — | Not Executed |

**Tests added or updated:** `App.test.tsx`.

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed on the final files: formatting, linting, and types clean; 1 test passed, 0 failed; build created |
| `npm audit` | 0 vulnerabilities |

**Manual checks:** development page and production preview opened in the built-in Chromium browser. Also confirmed: only `helpers/pdf.ts` may import the PDF libraries, and Git would ignore the intended files but no documentation, transcript, skill, or lockfile.

**Not executed:** other browsers, 360 px, themes, and keyboard, because the page is one heading without styles or controls. They apply from T003.

**Self-review:** `.gitignore` first ignored every `.log` file, which could have hidden a transcript. It now ignores only npm's own logs, and the check was repeated.

**Handoff checklist:** H1, H3, H5 to H9, H11, and H12 passed. Not applicable: H2 (no financial logic), H4 (no Design System work until T003), and H10 (no deviations).

**Limitations, open questions, and follow-ups**

- For T003: adding a shadcn/ui component installs the package `cn`, which TDR-02 does not cover, and does not install `radix-ui` or `class-variance-authority`, which the component needs.
- The import restriction covers normal imports, not `import()` inside a function. Reviewers check this when the PDF libraries are added.

**For the reviewer:** start with `vite.config.ts` and `eslint.config.js`. The thresholds name exact files, so renaming or splitting a financial helper must also update them.

## Code Review Record

### 2026-12-13 (re-review) — APPROVED

**Scope:** re-review of CR-001 and CR-002. Git history not available; changes were confirmed by comparing with a copy made before the fixes. Only the two configuration files and the documents named in the implementation entry changed. The same session implemented this task, so this review is not fully independent.

**Files reviewed:** `frontend/vite.config.ts`, `frontend/eslint.config.js`, and the changed documents.

**Earlier findings**

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | Untested files without conditions now fail for the Decimal, calculation, recommendation, and schema files. A half-tested file fails, a fully tested one passes, and other files still have no threshold |
| CR-002 | Resolved | `import()` of either PDF library is reported in a component, a hook, and another helper. The PDF helper and a package with a similar name are not. Normal imports are still reported |

**New findings**

#### CR-003 — An untested file with only constants still passes
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Test quality · **Status:** Open
- **Location:** `frontend/vite.config.ts`, coverage thresholds
- **Problem and evidence:** A schema file containing only a constant has no functions or branches, and passed without a test.
- **Impact:** Small. No calculation can be in such a file, and [T006](T006-input-validation.md) requires tests for every limit.
- **Source:** None broken; OQ-31 covers branches and functions.
- **Recommended fix:** Optional: also require 100% of statements for these files. It needs the owner's approval.
- **Verify by:** Repeat the same file; it must fail.

**Acceptance criteria:** 2, 3, and 4 Passed again, and 4 now includes functions. 1 and 5 to 9 remain Passed from the first review, because the fixes cannot affect them. 10 is Not Executed: finalization confirms it.

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm ci` and `npm run check` in a clean copy | 1 test passed; everything clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Application build compared with the one before the fixes | Identical files | Passed |

**Approval checklist:** A1, A2, A4 to A6, and A11 to A16 passed. Not applicable: A3, A7 to A10, as in the first review.

**Approved deviations:** location in `frontend/`, owner, 2026-12-13 (OQ-30).

**Remaining risks and limitations:** CR-003. Only the built-in Chromium browser was used; other browsers are checked from T003.

**Next action:** [T002](T002-publish-repository-and-hosting.md) can be groomed and started under its approved exception. `finalize-task` then completes T001.

### 2026-12-13 — NEEDS_CLARIFICATION

**Scope:** first review, at the location `frontend/`. Git history not available; reviewed from the file list and the folder contents, so exact changes could not be confirmed from a diff. The same session implemented this task, so this review is not fully independent.

**Files reviewed:** every file in `frontend/` except generated folders, with the lockfile checked for source, integrity, and install scripts; root `README.md`, `.gitignore`, and `.nvmrc`.

**Findings**

#### CR-001 — A financial file without any test can pass the check
- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Test quality · **Status:** Open
- **Location:** `frontend/vite.config.ts`, coverage thresholds
- **Problem and evidence:** The threshold counts only branches. A file without conditions has none, which counts as 100%. An untested `calculations.ts` containing only an addition, and an untested schema file without conditions, both passed with exit code 0.
- **Expected / actual:** "a financial file without any test also fails" / it passes, with 0% of its functions run.
- **Impact:** Most pricing formulas are plain arithmetic without conditions. A missing test for one would not be noticed by the check. The comment in the file promises the opposite.
- **Source:** How, step 7. Criterion 4 is met as written, because it mentions only branches.
- **Recommended fix:** Also require 100% of functions for the same files. Tried in a temporary copy: the untested file then fails. This extends OQ-20, so it needs the owner's decision.
- **Verify by:** Repeat the two untested files without conditions; both must fail.

#### CR-002 — The PDF import restriction misses imports inside functions
- **Severity:** Medium · **Blocking:** No, but fixing or deferring it needs the owner's decision · **Type:** Confirmed defect · **Category:** Architecture · **Status:** Open
- **Location:** `frontend/eslint.config.js`, `pdfLibraries`
- **Problem and evidence:** A component containing `import("jspdf")` was not reported by the import restriction. A normal import was.
- **Expected / actual:** Only the PDF helper can import the PDF libraries / the form planned for them is not checked, because they load only when exporting (TDR-02).
- **Impact:** None today, because the libraries are not installed. From T004, a component could bypass the helper unnoticed.
- **Source:** Code quality, Code rule 7.
- **Recommended fix:** Add ESLint's built-in syntax restriction for such imports outside the PDF helper. Tried in a temporary copy: it reports the import. No new package is needed.
- **Verify by:** Lint a component with such an import, and the PDF helper with the same one.

**Acceptance criteria**

| Criterion | Expected | Method | Actual result | Status |
| --- | --- | --- | --- | --- |
| 1 | Heading, no console error | Clean copy, `npm ci`, `npm run dev`, built-in Chromium browser | As expected | Passed |
| 2 | Fixed order, stops at first failure | Full check, then one fault per step | Passed clean; each fault stopped at its step | Passed |
| 3 | Four kinds of fault reported | Faulty files; unused code from the implementation evidence of this session | All reported, including type-only and re-exported React imports | Passed |
| 4 | Below 100% of branches fails | Untested and half-tested files | Fails as written; see CR-001 for what it does not cover | Passed |
| 5 | Only approved packages | Compared all 20 direct packages with TDR-02 | All covered | Passed |
| 6 | Heading found by role | Read and ran the test; changing the heading made it fail | As expected | Passed |
| 7 | README commands work | Install, start, and check repeated; the others from the implementation evidence of this session | As expected | Passed |
| 8 | Radix UI component in the approved folder | Added a dialog in a copy | Created in `frontend/src/components/ui/` with `radix-ui` | Passed |
| 9 | Other folders unchanged | Folder comparison from the implementation evidence | Changed only for OQ-30 and task records | Passed |
| 10 | Definition of Done | Confirmed at finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm ci`, `npm run check` in a clean copy | 1 test passed; formatting, linting, types, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Storage cleanup between tests | A second test found both storages empty | Passed |
| Coverage for files without conditions | Untested files passed | Failed (CR-001) |
| PDF import inside a function | Not reported | Failed (CR-002) |

**Approval checklist:** Passed: A1, A2, A4, A6, A11, A13, A14, A15. Failed: A5 (CR-002), A12 (CR-001), A16 (both open). Not applicable: A3 (no financial logic), A7 and A8 (no hooks, state, or rendering risk), A9 and A10 (design and accessibility start with T003; the page has a main area, one heading, a title, and a language).

**Approved deviations:** location in `frontend/`, owner, 2026-12-13 (OQ-30).

**Remaining risks and limitations:** only the built-in Chromium browser was used.

**Next action:** the owner decides on CR-001 and CR-002. Then `implement-task` fixes them, followed by a re-review.

## Finalization Record

### 2026-12-13 — FINALIZED

**Review approval:** re-review of 2026-12-13. The application and its configuration have not changed since they were first committed in `d2f979e`.

**Acceptance criteria:** 1 to 9 Passed, with evidence reused from the approved review. Criterion 10 Passed: the Definition of Done is confirmed below.

**Final verification:** in a fresh clone of `main`, `npm ci` reported 0 vulnerabilities and `npm run check` passed with 1 test.

**Pull request:** Not applicable. The application was published in the first commit of the repository, `d2f979e`, through [T002](T002-publish-repository-and-hosting.md).
**Preview:** Not applicable, for the same reason.
**Production:** https://ratecraft-one.vercel.app, deployed from `d535851` with `npm ci` and Node.js 24.x. The heading is shown without console errors, the page requests files only from its own address, and its files are identical to a build from a fresh clone of `main`.
**Definition of Done:** DOD-01, DOD-04 to DOD-10, DOD-14 to DOD-16, and DOD-18 passed. For DOD-14, `main` contains the first commit. Not applicable: DOD-02 (no financial logic), DOD-03 (no user journey), DOD-11 to DOD-13 (first commit), and DOD-17 (no story).
**Story status:** unchanged; this task covers no user story.
**Follow-ups:** CR-003 (Low) stays open: a covered financial file that contains only constants passes without a test.
