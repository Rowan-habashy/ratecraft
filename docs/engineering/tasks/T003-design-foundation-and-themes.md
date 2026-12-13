# T003 — Build the design foundation and themes

**Status:** Completed

## What

RateCraft needs its own visual foundation, in Light and Dark, before any screen is built.

**Expected outcome:** a page shell with the wordmark and theme switch works in both themes, and later screens can be built from tokens and shared components only.

**In scope**

- All tokens for both themes, and the shadcn/ui mapping
- Inter as a local font file
- Button (Primary, Secondary, Quiet), Card, Message, and Badge
- Header with wordmark and theme switch
- Theme provider, first-paint script, and saving the choice
- Application error boundary with reload
- The approved packages that these parts need

**Out of scope**

- Destructive button and confirmation dialog: [T012](T012-cancel-and-start-over.md)
- Text field: [T008](T008-home-page-and-wizard-start.md); table and meter: [T010](T010-financial-report.md) and [T011](T011-report-charts.md)
- Starting over from the error boundary: [T012](T012-cancel-and-start-over.md)
- Page content: the existing heading stays until [T008](T008-home-page-and-wizard-start.md)

## Why

Every screen depends on these values. Adding the Dark theme later would mean revisiting every component. A theme chosen before the first paint avoids a flash for users in dark surroundings (US-18).

## How

1. Define every token from [Colors](../design-system/colors.md), [Typography and layout](../design-system/typography-and-layout.md), and the motion table in [Components](../design-system/components.md) once in `frontend/src/styles/`, with Dark values applied when the page is marked as dark. Connect them to Tailwind CSS and to the shadcn/ui names, and remove access to the default palette, text sizes, corner sizes, and shadows. The Light values must also apply to a part of the page marked as light, because the PDF version needs that later. Set the browser's own color scheme with each theme, so that scroll bars follow it.
2. Add the Inter variable font file with its license to `frontend/src/assets/`. The confirmed source is release v4.1 of `rsms/inter` on GitHub: `docs/font-files/InterVariable.woff2` and `LICENSE.txt`.
3. Add the storage helper in `helpers/browser-storage`. It reads, writes, and removes text and reports failure; the caller decides what to do.
4. Build the theme provider in `context/`, separate from the pricing session, following [Themes and PDF](../design-system/themes-and-pdf.md). It holds the choice, follows the device while System is selected, removes its listener, and treats unknown or unreadable values as System.
5. Add the small script in `frontend/index.html`. It uses the same key and rules as the provider. A comment in each place names the other.
6. Install `clsx`, `tailwind-merge`, `class-variance-authority`, `radix-ui`, `lucide-react`, and `user-event`. Create `helpers/class-names` with the first two, and teach it the RateCraft names for text sizes, corners, and shadows. Without this, a text size combined with a text color is silently removed.
7. Add the shared components with shadcn/ui. Its tool installs the package `cn`, which is not approved: remove it, and import from `helpers/class-names` instead. Replace its theme-specific styles, transparent colors, and default sizes with tokens. Include only the variants listed above.
8. Build the header in `components/layout/`. The wordmark is text, not a heading. The theme switch is one labeled group with icon and text, and uses the theme hook. One option is always selected; choosing the selected one again changes nothing. On narrow screens the header may use two rows.
9. Add the error boundary in `components/layout/` as the one approved class component, outside the providers. It explains what happened and offers a reload, without technical details.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Colors](../design-system/colors.md) | No Change Required | All values for this scope are defined. OQ-28 concerns only the Destructive button, which is out of scope |
| [Themes and PDF](../design-system/themes-and-pdf.md) | No Change Required | Behavior is fully described |
| [React](../engineering-standards/react.md) | Update Required (done) | The error boundary must be a class |
| [Source structure](../system-design/source-structure.md) | Update Required (done) | Gives the error boundary a location |
| [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md) | No Change Required | Covers every package needed. The owner chose to keep `clsx` and `tailwind-merge` |

**Approved changes made:** On 2026-12-13: OQ-27 added to the decisions and React standards; error boundary added to the source structure.

**Source revision:** `ec61d0c`, reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-04, JTBD-06
- **Stories and criteria:** US-18: AC-18.1, 18.2, 18.4, 18.5, 18.8. Prepares AC-18.3, 18.6, 18.7, and 18.9
- **Requirements:** FR-06, NFR-04, NFR-06
- **Decisions:** OQ-09, OQ-11 to OQ-18, OQ-27, [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md), [TDR-10](../../TDRs/TDR-10-centralized-theming-with-semantic-tokens.md)
- **Design System:** [Colors](../design-system/colors.md), [Typography and layout](../design-system/typography-and-layout.md), [Components](../design-system/components.md), [Themes and PDF](../design-system/themes-and-pdf.md), [Accessibility and review](../design-system/accessibility-and-review.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Reliability and security](../engineering-standards/reliability-and-security.md)

## Dependencies

- [T002](T002-publish-repository-and-hosting.md): provides the repository, branches, and previews that this task is delivered through

## Acceptance Criteria

- [x] **1.** Without a saved choice, the theme matches the device, and follows a change of the device setting without a reload (AC-18.1, AC-18.2).
- [x] **2.** A chosen theme applies at once to the whole page and is used after the browser is reopened, even if the device differs (AC-18.4).
- [x] **3.** With Dark in use, loading and refreshing never shows Light first (AC-18.5).
- [x] **4.** With Local Storage blocked or holding an unknown value, System is used and a new choice works until the page is closed (AC-18.8).
- [x] **5.** Only the theme choice is written to Local Storage.
- [x] **6.** No color, size, or shadow value is defined outside `frontend/src/styles/`, and default Tailwind colors are unavailable.
- [x] **7.** Every contrast pair used here meets the verified values in both themes, and disabled, hover, pressed, and focus states match the Design System.
- [x] **8.** The theme switch works by keyboard, announces the selected option, and the header fits at 360 px and at 200% text size.
- [x] **9.** An unexpected rendering error shows an explanation and a working reload, without a technical message.
- [x] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Tests with a replaced device setting; manual change of the device setting | Component, Manual |
| 2 | Test of saving and restoring; manual reopening | Component, Manual |
| 3 | Recorded check with slowed loading, in the production build | Manual |
| 4 | Tests for both cases | Component |
| 5 | Test; inspect browser storage | Component, Manual |
| 6 | Search the source; try a default color in a temporary copy | Manual |
| 7 | Show every variant and state on a temporary page that is not committed, and check it in both themes; recalculate contrast | Manual |
| 8 | Test by role and label; keyboard and screen reader check; resize | Component, Manual |
| 9 | Test with a component that fails | Component |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Criteria 1 to 5 and 8 are also checked in each supported browser that is available; the others are reported as not executed. A test of `helpers/class-names` confirms that a text size and a text color are both kept. A test confirms that the first-paint script and the provider use the same storage key.

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** documentation and code at `ec61d0c`. The shadcn/ui tool (4.24.1), Tailwind CSS, and the class helpers were tried in a temporary copy.
- **Main findings:**
  - T002 is completed, and the repository, previews, and production work.
  - The shadcn/ui tool installs only `cn`. It does not install `radix-ui` or `class-variance-authority`, which its components import.
  - `cn` and `tailwind-merge` both drop a RateCraft text size when a text color follows it, unless they are configured. Corner names are not combined correctly either.
  - Default colors, text sizes, corners, and shadows can be switched off in Tailwind CSS while RateCraft names keep working.
  - All contrast values used here were recalculated and match the Design System.
  - Card, Message, and Badge are not used on a page yet, so checking them needs a temporary page.
- **Changes made:** scope, steps 1, 2, and 6 to 9, documentation impact, references, and verification. The acceptance criteria are unchanged.
- **Decisions:** by the owner on 2026-12-13: Inter from the official release v4.1, and `clsx` with `tailwind-merge` instead of `cn`.
- **Definition of Ready:** all checks passed, except P3, which is not applicable because there is no financial logic.
- **Remaining:** nothing. OQ-28 concerns only the Destructive button, which is out of scope.

## Implementation Record

### 2026-12-13 (third entry) — READY_FOR_REVIEW

**Summary:** the three open manual checks are done. No code changed.

The owner was asked to perform these checks on their own computer, and reported on 2026-12-13 that everything works. They gave one answer for all three, without details or browser versions.

| Check | Expected | Status |
| --- | --- | --- |
| Safari: choose Dark, quit, and open the page again | Still Dark, without a light flash | Passed, reported by the owner |
| VoiceOver: move to the theme switch | "Theme", the name of the option, and whether it is selected are announced | Passed, reported by the owner |
| Firefox: Tab and arrow keys | A clear ring surrounds the selected option | Passed, reported by the owner |

**Acceptance criteria:** 8 is now Passed. 10 is confirmed at finalization. The others are unchanged.

**Handoff checklist:** H8 and H9 now pass.

### 2026-12-13 (second entry) — PENDING_VERIFICATION

**Started from:** In Progress, returned from code review with CR-001. The owner approved the fix on 2026-12-13.

**Summary:** text in a part marked with its own theme now uses that theme's color. The three manual checks from the first entry are still open.

| File | Change | Responsibility |
| --- | --- | --- |
| `frontend/src/styles/index.css` | Modified | Sets the text color on the page and on every part with its own theme |
| `frontend/src/tests/components/styles.test.tsx` | Created | Regression test for CR-001, with the real styles |
| `frontend/vite.config.ts` | Modified | Tests can load all files in `src/styles/`, not only the tokens |

**Verification**

| Check or command | Result | Status |
| --- | --- | --- |
| New test before the fix | Failed: `#F1F5F9` instead of `#102A2A` | As expected |
| `npm run check` after the fix | 40 tests passed, 0 failed; everything clean | Passed |
| Chrome, light part in the Dark theme | `#102A2A` on `#FFFFFF`; a color class of its own still applies; page text is correct in both themes | Passed |

**Acceptance criteria:** unchanged from the first entry.

**Not executed:** screen reader, Safari, and the focus ring in Firefox.

**Handoff checklist:** H8 and H9 are Not Executed, for these checks. The others are unchanged.

**For the reviewer:** only the files above changed since the review.

### 2026-12-13 — PENDING_VERIFICATION

**Started from:** Ready, branch `feat/T003-design-foundation` from `ec61d0c`. `npm run check` passed before the first change.

**Summary:** everything in scope is built and works in both themes. Three manual checks need a person at the computer: a screen reader, Safari, and the focus ring in Firefox.

**Files** (in `frontend/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `src/styles/tokens.css` | Created | All design values for both themes; removes Tailwind's own |
| `src/styles/index.css` | Modified | Inter, page defaults, and focus ring |
| `src/assets/InterVariable.woff2`, `InterVariable-LICENSE.txt` | Created | Inter 4.1; identical to the official files |
| `src/helpers/class-names.ts`, `browser-storage.ts` | Created | Joining class names; text in browser storage |
| `src/constants/storage-keys.ts`, `src/types/theme.ts` | Created | Storage key; theme choices |
| `src/context/ThemeProvider.tsx`, `theme-context.ts`, `src/hooks/useTheme.ts` | Created | Theme choice |
| `index.html` | Modified | First-paint script |
| `src/components/ui/button.tsx`, `card.tsx`, `badge.tsx`, `message.tsx` | Created | Shared components |
| `src/components/layout/Header.tsx`, `ThemeSwitch.tsx`, `ErrorBoundary.tsx` | Created | Page shell |
| `src/App.tsx`, `src/main.tsx` | Modified | Use the shell, provider, and error boundary |
| `src/tests/` | Created, Modified | Tests and shared setup |
| `vite.config.ts` | Modified | Lets one test read the token file |
| `package.json`, `package-lock.json` | Modified | Approved packages |

**Decisions applied:** OQ-09, OQ-11 to OQ-18, OQ-27, TDR-02, TDR-05, TDR-10

**Differences in detail from the plan, for the reviewer to judge**

- The theme switch uses the browser's own radio buttons. In a real browser, the Radix version moved the focus without selecting the option when an arrow key was pressed briefly.
- `radix-ui` is therefore not installed, because nothing would use it yet. It is approved, and T012 needs it for the dialog.
- The shadcn/ui alert became `message.tsx`, after its name in the Design System. Only the variants in scope exist. The Key amount card is left to the task that first shows one.
- Choosing System removes the saved value, because a missing value means System.
- Spacing is also limited to the approved scale.

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Tests AC-18.1 and AC-18.2; device setting changed while the page was open | Follows the device without a reload | Passed |
| 2 | Tests AC-18.3 and AC-18.4; page loaded again in Chromium, Chrome, and Firefox | Applied at once, and Dark was kept. The browser itself was not closed and reopened | Passed |
| 3 | Production build with styles delayed by 3 s and the application by 7 s; Dark saved on a light device; tests AC-18.5 | Marked as dark from the first measurement at 20 ms; never Light | Passed |
| 4 | Tests AC-18.8; unknown value in Chrome and Firefox | System used; new choice works | Passed |
| 5 | Test; storage and cookies inspected | Only `ratecraft-theme`; nothing for System | Passed |
| 6 | Searched the source; seven default classes tried in a temporary copy | No value outside `styles/`; none of the seven exists | Passed |
| 7 | Temporary page with every variant; contrast measured from the rendered page | Lowest text contrast 4.57 Light and 5.17 Dark; edges at least 3.31; states match. Pressed was confirmed from the styles only | Passed |
| 8 | Test by role; real key presses; 360 px and 200% text | Keyboard works and nothing is cut off. Not checked with a screen reader | Not Executed |
| 9 | Test; failing page in Chromium | Explanation, working reload, no technical text | Passed |
| 10 | Confirmed at finalization | — | Not Executed |

**Tests added or updated:** 38 added and 1 updated. Six deliberate faults in a temporary copy each made a test fail.

**Commands run**

| Command | Result |
| --- | --- |
| `npm ci` | 0 vulnerabilities |
| `npm run check` | Passed; 39 tests, 0 failed |

**Manual checks:** built-in Chromium at 1100, 800, and 360 px in both themes; Chrome 158 and Firefox 150 without a visible window, at 800 and 360 px. The axe scan found no violations in either theme, on the page and on the temporary page with all components.

**Not executed**

- Screen reader: needs a person with VoiceOver.
- Safari: cannot be automated here without changing a system setting.
- Focus ring in Firefox: its invisible window never receives focus. It is confirmed in Chromium and Chrome.

**Self-review:** fixed the Radix keyboard problem, an alert role that hid the main area of the error page, a test that checked nothing because it found no names, and an edge on disabled buttons.

**Handoff checklist:** H8 and H9 are Not Executed, for the checks above. H1, H3 to H7, H11, and H12 passed. Not applicable: H2 (no financial logic) and H10 (no deviations).

**Limitations:** while the style file is still loading, the browser may show an empty page in its own color. It shows nothing of RateCraft in the wrong theme. New token names for text, spacing, corners, or shadows must also be added to `class-names.ts`; a test covers the text sizes.

**For the reviewer:** start with `tokens.css`, then `ThemeProvider.tsx` together with the script in `index.html`.

## Code Review Record

### 2026-12-13 (second entry) — APPROVED

**Scope:** re-review of the CR-001 fix and the three open checks, on the uncommitted changes compared with `ec61d0c`. The same session implemented this task, so this review is not fully independent.

**Files reviewed:** `frontend/src/styles/index.css`, `frontend/src/tests/components/styles.test.tsx`, and `frontend/vite.config.ts`. By modification time, no other file in `frontend/` changed after the first implementation entry.

**Findings:** None.

**Earlier findings**

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | `index.css` sets the text color on the page and on every part with its own theme. With that rule removed in a temporary copy, the new test fails and the other 39 pass |

**Acceptance criteria:** 8 is Passed, from the owner's report together with the accessibility data and key presses of the first review. 1 to 7 and 9 remain Passed, because the fix does not affect their evidence. 10 is confirmed at finalization.

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm ci` | 0 vulnerabilities | Passed |
| `npm run check` | 40 tests passed, 0 failed; formatting, linting, types, and build clean | Passed |
| Safari, VoiceOver, focus ring in Firefox | The owner reported that everything works | Passed, reported by the owner |

**Approval checklist:** A2, A10, and A14 now pass. The others are unchanged.

**Approved deviations:** None.

**Remaining risks and limitations:** the plan of T012 does not mention installing `radix-ui`; its grooming should add it.

**Next action:** `finalize-task`.

### 2026-12-13 — PENDING_VERIFICATION

**Scope:** first review, of the uncommitted changes on `feat/T003-design-foundation` compared with `ec61d0c`. The same session implemented this task, so this review is not fully independent. The implementation was handed over as PENDING_VERIFICATION, so it could be reviewed for defects but not approved.

**Files reviewed:** all changed and new files in `frontend/`, the task, and the index.

**Findings**

#### CR-001 — Ordinary text is unreadable in a light part of a dark page
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `frontend/src/styles/index.css`, base styles of `html`
- **Problem and evidence:** The text color is set once, on the page. A part marked as light gets the Light values, but inherits the text color already calculated for Dark. Measured in Chrome: `#F1F5F9` text on a `#FFFFFF` surface.
- **Expected / actual:** Foreground of the Light theme, `#102A2A` / Foreground of the Dark theme
- **Impact:** None today, because nothing uses a light part yet. In T004 and T014, text without a color class of its own would disappear from a PDF exported in Dark.
- **Source:** Step 1 of this task; OQ-14 (PDFs are always Light)
- **Recommended fix:** Also set the text color on every part that is marked with a theme.
- **Verify by:** Show a part marked as light, without a text color class, in the Dark theme, and read its color.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Read the code and tests; Chrome and Firefox with both device settings. Following a live change is from this session's implementation evidence | Matches the device | Passed |
| 2 | Chose Dark on a light device, closed Chrome and Firefox completely, and opened them again | Dark was used in both | Passed |
| 3 | Read the script and its tests; slow loading is from this session's implementation evidence | Theme set before styles and application load | Passed |
| 4 | Chrome with storage that fails as soon as it is accessed, which the tests do not cover | System used; Light could be chosen and stayed | Passed |
| 5 | Read every use of storage in the source, and the test | Only the theme key | Passed |
| 6 | Compared all 27 colors with the Design System by script; searched the source in the implementation session | No difference in either theme | Passed |
| 7 | Hover and pressed with a real mouse press in both themes; contrast from this session's implementation evidence | All states match the Design System | Passed |
| 8 | Accessibility data from Chrome; 320 px, which equals 400% zoom | Group "Theme", three named options, and the selected one are exposed; nothing is cut off. Not heard with a screen reader, and the focus ring was not seen in Firefox | Not Executed |
| 9 | Read the code and test; reload is from this session's implementation evidence | Explanation and reload, no technical text | Passed |
| 10 | Confirmed at finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm run check` | 39 tests passed; formatting, linting, types, and build clean | Passed |
| High-contrast mode in Chrome | Text, separators, and focus ring stay visible; the selected option is semibold | Passed |
| Reduced motion in Chrome | Duration becomes 0 | Passed |
| Names in `class-names.ts` compared with `tokens.css` | Identical | Passed |
| Screen reader, Safari, focus ring in Firefox | Need a person at this computer | Not Executed |

**Approval checklist:** Passed: A1, A4 to A9, A11 to A13, A15, and A16. Not Executed: A2, A10, and A14, for the three checks above. Not applicable: A3 (no financial logic).

**Approved deviations:** None. The differences in the Implementation Record are details within the plan. Browser radio buttons satisfy step 8, and leaving out `radix-ui` follows the rule against unused dependencies.

**Remaining risks and limitations:** the plan of T012 does not mention installing `radix-ui`; its grooming should add it.

**Next action:** the owner performs the three checks, and CR-001 can be fixed at the same time. Then a short re-review.

## Finalization Record

### 2026-12-13 — FINALIZED

**Acceptance criteria:** 1 to 9 Passed, as recorded in the entry below. 10 Passed: the Definition of Done is confirmed here.

**Pull request:** [3](https://github.com/Rowan-habashy/ratecraft/pull/3), merged on 2026-12-13 with the owner's approval as `628c99a`. The merge added no other change.
**Preview:** https://ratecraft-git-feat-t003-design-40a7b6-rowans-projects-7a8d847a.vercel.app, for `9ab0366`; successful. Light, Dark, and System work at 360 px, and Dark is kept after a reload.
**Production:** https://ratecraft-one.vercel.app, deployed from `628c99a`. The page requests the same script and style file names as the verified build. All three themes work at 360 px, Dark is kept after a reload, Inter is available, and the console shows no errors.
**Definition of Done:** DOD-01, DOD-03 to DOD-16, and DOD-18 passed. Not applicable: DOD-02 (no financial logic) and DOD-17 (no story completed).
**Story status:** US-18 stays "Not implemented". AC-18.3, AC-18.6, AC-18.7, and AC-18.9 belong to T012, T013, and T015.
**Follow-ups:** the grooming of T012 must add installing `radix-ui`.

### 2026-12-13 — READY_FOR_PR

**Review approval:** second review entry of 2026-12-13. No application file, test, configuration, or dependency changed after it.

**Acceptance criteria.** Automated tests were run again. Manual evidence is reused from the records above.

| Criterion | Expected | Method | Actual result | Evidence | Status |
| --- | --- | --- | --- | --- | --- |
| 1 (AC-18.1, AC-18.2) | Follows the device without a reload | Tests; live change in a browser | Follows the device | Implementation and review records | Passed |
| 2 (AC-18.4) | Choice applies at once and survives reopening | Tests; Chrome, Firefox, and Safari closed and reopened | Dark was kept | Review record; owner's report for Safari | Passed |
| 3 (AC-18.5) | Never Light first with Dark in use | Tests; slow loading of the production build | Dark from the first measurement | Implementation record | Passed |
| 4 (AC-18.8) | System is used when storage fails or holds an unknown value | Tests; Chrome with failing storage | System used; a new choice works | Review record | Passed |
| 5 | Only the theme choice is stored | Test; storage inspected | Only `ratecraft-theme` | Implementation and review records | Passed |
| 6 | No design values outside `src/styles/` | Source search; comparison of 27 colors | No difference | Review record | Passed |
| 7 | Contrast and states match the Design System | Measured from the rendered page | Text at least 4.57; edges at least 3.31 | Implementation and review records | Passed |
| 8 | Keyboard, screen reader, 360 px, and 200% text | Key presses, sizes, VoiceOver, and Firefox | All work | Review record; owner's report | Passed |
| 9 | Error page with a working reload | Test; failing page | Explanation and reload, no technical text | Implementation record | Passed |
| 10 | Definition of Done is met | Checklist | Waits for the merge and production | Below | Not Executed |

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm ci` and `npm run check` | 0 vulnerabilities; 40 tests passed, 0 failed; everything clean | Passed |

**Definition of Done:** DOD-01 and DOD-03 to DOD-09 passed; criterion 10 is the Definition of Done itself. DOD-02 is not applicable, because there is no financial logic.

**Documentation updated:** this task and the index.

**Related stories:** US-18, criteria AC-18.1, AC-18.2, AC-18.4, AC-18.5, and AC-18.8. T012, T013, and T015 cover the rest, so the story stays "Not implemented".

**Branch:** `feat/T003-design-foundation`

**Approved limitations:** None.

**Still to verify:** pull request checks, preview, merge, and production.
