# T005 — Implement financial calculations and recommendations

**Status:** Completed

## What

All results in RateCraft come from one set of financial rules. They must be exact and proven before any screen shows them.

**Expected outcome:** every rule is available as a tested pure function that gives the documented results to the cent.

**In scope**

- Decimal configuration and the two rounding functions
- Pricing results, existing rate warnings, offer results, and target achievement
- Recommendation with threshold and gap
- Formatting of money, hours, and percentages
- Financial types and input limit constants

**Out of scope**

- Reading and checking typed text: [T006](T006-input-validation.md)
- Sentences and display: [T009](T009-project-and-offer-steps.md) and [T010](T010-financial-report.md)

## Why

An error here would mislead freelancers about real income and would appear on every screen at once. Pure functions allow thousands of cases to be checked quickly (NFR-01).

## How

1. Install `decimal.js` in `frontend/`, as approved in [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md). A copy is already present only because a test tool uses it, so it must be listed as our own dependency. Create its single configuration and the two money rounding functions in `helpers/decimal`, following [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md). Use a separate copy of the library's settings, with 40 digits.
2. Define the types in [Data and calculations](../system-design/data-and-calculations.md). An absent offer or existing rate is explicitly absent. Pricing and offer results are separate. Offer results hold net project earnings twice, with clear names: the displayed amount and the exact value (BR-09).
3. Define every limit in `constants/` from [Inputs and limits](../../PRDs/terminology-and-inputs.md#inputs-and-limits). Nothing else defines a limit. Write them as text, because inputs are created from text and `constants/` may not import a helper. Include the limit of two decimal places.
4. Implement BR-01 to BR-12, BR-14, and BR-15 in `helpers/calculations`, exactly as written in [Financial rules](../../PRDs/financial-rules.md), with one final division. Name each rule beside its code. A zero divisor stops with a clear error. Three places are easy to get wrong:
   - **Target achievement (BR-14)** also needs one division: `N × Hm × 100 ÷ (H × (I + X))`. This is the same formula as `F ÷ T × 100`. Dividing `F` by `T` after both were divided shows 49.9% instead of 50.0% in the case under Testing.
   - **Rounded down means toward the lower number,** also below zero: −1.09% becomes −1.1% (AC-13.6). The library's "round down" goes toward zero and gives −1.0%.
   - **Displayed net project earnings are `O − K − E`,** never the rounded exact value. The two can differ by a cent.
5. Return offer results from a separate function, so that the simulator can later use it unchanged.
6. Implement BR-13 in `helpers/recommendation` on exact values. Return a named outcome, the threshold used, and the gap in cents, without text for users. The threshold is `B` for *Consider rejecting* and `M` for the other two.
7. Implement `helpers/formatting` from Decimal text, following [Numbers](../design-system/typography-and-layout.md): US format, true minus sign, and no scientific notation.
   - An amount that rounds to zero is `$0.00`, without a minus sign (AC-06.2). The library keeps the sign of −$0.00005.
   - "less than $0.01" is only for target hourly earnings (DD-03). Effective hourly earnings show `$0.00` (AC-06.3).
   - Target achievement has exactly one decimal. Percentages and hours that the user entered are shown without rounding.
8. Test every documented example and boundary. Then test INV-01 to INV-11 over many generated inputs across the full limits, with a fixed seed. A few lines of test code can generate them; no further package is approved or needed.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Financial rules](../../PRDs/financial-rules.md) | No Change Required | Rules, examples, and invariants are complete |
| [Data and calculations](../system-design/data-and-calculations.md) | No Change Required | Structures and flow are defined |
| [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md) | No Change Required | Precision is defined, including one division for each result |
| [Typography and layout](../design-system/typography-and-layout.md) | No Change Required | Number formats are defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** `990ff5c`, reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, ROLE-02, JTBD-01 to JTBD-06
- **Stories and criteria:** AC-07.2, AC-07.6, AC-17.6. Proves the amounts of US-01 to US-07, AC-13.6, and AC-14.1
- **Requirements and rules:** FR-01 to FR-05, NFR-01, NFR-03, NFR-08, NFR-09, BR-01 to BR-16, INV-01 to INV-11
- **Decisions:** BD-01 to BD-10, OQ-01 to OQ-05, DD-03, [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md), [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md)
- **Design System:** [Typography and layout](../design-system/typography-and-layout.md)
- **Engineering Standards:** [Code quality](../engineering-standards/code-quality.md), [Testing](../engineering-standards/testing.md)

## Dependencies

- [T002](T002-publish-repository-and-hosting.md): provides the repository, branches, and previews that this task is delivered through

## Acceptance Criteria

- [x] **1.** Pricing matches every amount in AC-01.1 to AC-01.7, AC-02.2, AC-02.3, AC-03.1 to AC-03.5, AC-03.7, and AC-04.2 to AC-04.5.
- [x] **2.** Offer results match AC-05.1 to AC-05.3, the amounts in AC-06.1 to AC-06.7, and AC-14.1.
- [x] **3.** The recommendation matches AC-06.1 to AC-06.7 and AC-06.12, and the gaps match AC-06.9 and AC-07.5.
- [x] **4.** Target achievement matches all five values in AC-13.6.
- [x] **5.** With the AC-07.6 inputs, the minimum acceptable offer is $5.00.
- [x] **6.** The minimum used as an offer gives *Consider accepting*, and $0.01 less does not, when valid (AC-07.2, INV-03).
- [x] **7.** INV-01 to INV-11 hold for generated inputs that cover both ends of every limit.
- [x] **8.** Formatting gives $2,463.15, −$20.00, $80,002,000,000.00, and "less than $0.01" for the documented cases (AC-17.6).
- [x] **9.** All branches and functions in the Decimal, calculation, and recommendation files are covered, and these files import no React, storage, or schema.
- [x] **10.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | One test for each example, with amounts from the documentation | Unit |
| 2 | One test for each example | Unit |
| 3 | One test for each row, including one cent either side | Unit |
| 4 | One test for each value. Also: income $98.20, expenses $142.16, 140 billable hours, 39% commission, 14 project hours, project expenses $26.29, and an offer of $62.80 give exactly 50.0% | Unit |
| 5 | Permanent regression test | Unit |
| 6 | Generated inputs with a fixed seed | Unit |
| 7 | Generated inputs with a fixed seed; formatted values for the display invariants | Unit |
| 8 | Unit tests, also for an amount just below zero that shows `$0.00`, and for `−1.1%` | Unit |
| 9 | Coverage thresholds, which already include these files. Linting for React; reading the imports for storage and schemas, which no lint rule covers | Unit, Manual |
| 10 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** documentation and code at `990ff5c`.
- **Main findings:**
  - T002 is completed. No financial code, type, or limit exists yet. Coverage thresholds for the three files are already configured.
  - Every amount, recommendation, and gap in the cited criteria was recalculated with exact fractions, outside the project. All match the documentation.
  - INV-02 and INV-04 to INV-08 held in about 60,000 generated cases. INV-03 was covered only by offers at and just below the minimum in those cases. INV-01 and INV-09 to INV-11 were not checked here.
  - With Decimal.js 10.6.0, dividing in stages gave a wrong target achievement in 53 of 200,000 cases, and a wrong minimum offer in 29. One final division avoids both. The recommendation was correct in all of them.
  - The plan did not mention that achievement rounds toward the lower number below zero, that −$0.00 must not appear, or that the displayed and exact net earnings can differ.
- **Changes made:** all steps except 5; documentation impact, references, and verification. Scope and acceptance criteria are unchanged.
- **Decisions:** none needed. Every refinement follows from an approved rule.
- **Definition of Ready:** all applicable checks passed. Not applicable: D4 and D5, because the task has no component or state.
- **Remaining:** nothing.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW (CR-001)

**Summary:** reworded the comment above `readCents` in `financial-invariants.test.ts`. No code or test behavior changed. `npm run check` passed with 147 tests.

### 2026-12-13 — READY_FOR_REVIEW

**Started from:** Ready, branch `feat/T005-financial-calculations` from `08ba091`. `npm run check` passed with 46 tests before the first change.

**Summary:** every financial rule is available as a tested pure function. No screen uses them yet.

**Files** (in `frontend/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `src/helpers/decimal.ts` | Created | Configuration, creating values from text, division, and rounding |
| `src/helpers/calculations.ts` | Created | BR-01 to BR-12, BR-14, BR-15 |
| `src/helpers/recommendation.ts` | Created | BR-13 |
| `src/helpers/formatting.ts` | Created | Money, target, achievement, percentages, and hours |
| `src/types/financial.ts` | Created | Inputs and results |
| `src/constants/input-limits.ts` | Created | All input limits, as text |
| `src/tests/unit/` | Created | `decimal`, `calculations`, `recommendation`, `formatting`, and `financial-invariants` tests |
| `src/tests/setup/financial-inputs.ts` | Created | Reference inputs for tests |
| `package.json`, `package-lock.json` | Modified | `decimal.js` 10.6.0 |

**Decisions applied:** BD-01 to BD-10, OQ-01 to OQ-05, OQ-20, OQ-31, DD-03, TDR-03, TDR-06

**Choices within the plan**

- The rates of step 1 have their own function, which the pricing function uses. Step 1 shows them before a project exists.
- A third rounding function rounds the achievement percentage down to one decimal. TDR-03 limits only *money* rounding to two functions.
- The result names the threshold, and its amount is in the pricing results.
- One hour is written "1 hour".

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 | `calculations.test.ts`: one case for each example, including both warnings and the $50.93 boundary | Passed |
| 2 | `calculations.test.ts`: offers of AC-05, AC-06, and AC-14.1 | Passed |
| 3 | `recommendation.test.ts`: every row, AC-06.12, and the gaps | Passed |
| 4 | `calculations.test.ts`: five values of AC-13.6 and the 50.0% case | Passed |
| 5 | `calculations.test.ts`: AC-07.6 gives $5.00 | Passed |
| 6 | `financial-invariants.test.ts`: INV-03 | Passed |
| 7 | `financial-invariants.test.ts`: 2,000 generated inputs with up to 7 offers each. Tests confirm that both limits of every input other than the offer, and all three recommendations, occur. The offer limits are always included | Passed |
| 8 | `formatting.test.ts` | Passed |
| 9 | Coverage thresholds of 100% hold. Imports read: only Decimal.js, types, and the Decimal helper | Passed |
| 10 | Confirmed at finalization | Not Executed |

**Tests added or updated:** 101 added.

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 147 tests, 0 failed |
| `npm audit` | 0 vulnerabilities |

**Further checks, outside the project**

- 40,000 random cases compared with exact fractions calculated in Python: 15 results each, no difference.
- 13 deliberate mistakes in a temporary copy, such as rounding to the nearest cent instead of up, or dividing in stages. The tests caught each one. A 14th was not caught: an artificial form of staged division that multiplied the divisor back in before dividing again. The two realistic forms were.
- The limits were compared with the table in the PRD by a script: identical.

**Manual checks:** None needed. Nothing is visible yet.

**Not executed:** None, apart from criterion 10.

**Self-review:** removed a type assertion from a test, and reduced the time of all tests from 13 to about 4 seconds by calculating each case once and using 2,000 instead of 5,000 inputs.

**Handoff checklist:** H1 to H3, H5 to H9, H11, and H12 passed. Not applicable: H4 (nothing is displayed) and H10 (no deviations).

**Limitations:** No lint rule prevents a native number from reaching a Decimal method. Types accept it, because the library does.

**For the reviewer:** start with `calculations.ts` beside the [Financial rules](../../PRDs/financial-rules.md). The riskiest parts are the single divisions of BR-11 and BR-14.

## Code Review Record

### 2026-12-13 — APPROVED (re-review of CR-001)

**Scope:** the only file in `frontend/` that changed since the review below is `financial-invariants.test.ts`, and only its comment.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | The comment now says that displayed text is read back on purpose. It is correct, and needs no test |

**New findings:** None. `npm --prefix frontend run check` passed with 147 tests. The approval checklist and remaining risks are unchanged.

**Next action:** `finalize-task`.

### 2026-12-13 — APPROVED

**Scope:** first review of the uncommitted work on `feat/T005-financial-calculations`, based on `08ba091`. The same session implemented it, so this review is not fully independent. No requirement, decision, or standard changed since grooming.

**Files reviewed:** all files in the Implementation Record, completely. The only dependency change is `decimal.js` 10.6.0, as approved in TDR-02.

**Findings**

#### CR-001 — A test comment claims more than is true
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Maintainability · **Status:** Open
- **Location:** `frontend/src/tests/unit/financial-invariants.test.ts`, comment above `readCents`
- **Problem and evidence:** The comment says that the check does not use the code being tested. The function calls `formatMoney`, which is tested code. Only the addition and comparison are separate.
- **Expected / actual:** The comment explains that displayed text is read back on purpose, as INV-01 and INV-02 ask / it suggests full independence
- **Impact:** None on results. A later reader could rely on these tests too much.
- **Source:** [Code quality](../engineering-standards/code-quality.md), comments explain why
- **Recommended fix:** Reword the comment.
- **Verify by:** Reading it.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 to 5 | Expected values in the tests compared with the user stories; tests run; separate calculation | All match | Passed |
| 6 | INV-03 test; separate calculation at the minimum and up to two cents below it | Accepted at the minimum, never below | Passed |
| 7 | Read each invariant test against the PRD; tests run | Each checks its invariant. Both ends of every limit occur | Passed |
| 8 | Displayed text compared in every case of the separate calculation | Identical | Passed |
| 9 | Coverage thresholds; imports read | 100% of branches and functions; no React, storage, or schema | Passed |
| 10 | Finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 147 tests passed; build without warnings | Passed |
| `npm audit`, `npm ci --dry-run` | 0 vulnerabilities; lockfile consistent | Passed |
| New reference in Python with whole numbers only, written from the Financial rules | 128,195 cases, 15 displayed results each, no difference. They include every combination of the input limits, offers within two cents of break-even and of the minimum, commissions that end in half a cent, and achievements at whole tenths | Passed |
| Seven new deliberate mistakes in a temporary copy | Five caught. The two wrong input limits were not; see the risks | Passed |

**Approval checklist:** A1 to A6, A11 to A14, and A16 passed. A9 passed for number formats only. Not applicable: A7, A8, and A10 (no component, state, or screen), and A15 (no deviations).

**Approved deviations:** None.

**Remaining risks and limitations**

- **No test notices a wrong value in `input-limits.ts`.** The values were compared with the PRD and are right today. [T006](T006-input-validation.md) tests the limits. Its tests must write the values out, and not read them from this file, or they would accept any mistake in it.
- TypeScript does not stop a native number from being passed to a Decimal method. Later reviews need to watch for this.

**Next action:** `finalize-task`. CR-001 may be corrected first, followed by a short re-review, or stay open.

## Finalization Record

### 2026-12-13 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#7](https://github.com/Rowan-habashy/ratecraft/pull/7), merged with the owner's approval on 2026-12-13 as `558334b`
**Preview:** <https://ratecraft-git-feat-t005-financi-ccf2eb-rowans-projects-7a8d847a.vercel.app>, commit `b51d5ad`: loads, all three theme settings, Inter, and 360 px correct
**Production:** <https://ratecraft-one.vercel.app>, deployment of `558334b` succeeded. It serves the same files as the reviewed build. All three theme settings, Inter, and 360 px correct; no console errors
**Definition of Done:** all checks passed, except DOD-03 (no user journey changes), which is not applicable
**Story status:** none changed. US-01 to US-07 need the screens that show these results (T008 to T010)
**Follow-ups:** the tests of T006 write the input limits out, because no test notices a wrong limit yet

### 2026-12-13 — READY_FOR_PR

**Review approval:** 2026-12-13, including the corrected comment. No file in `frontend/` changed after the re-review.

**Acceptance criteria:** 1 to 9 passed, with the evidence in the Code Review Record, reused because what it covers has not changed. Criterion 10 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 147 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** DOD-01, DOD-02, and DOD-04 to DOD-09 passed. Not applicable: DOD-03, because no user journey changes.

**Documentation updated:** the task index. No other document needed a change.

**Related stories:** proves the amounts of US-01 to US-07. None of these stories is complete, because no screen shows the results yet.

**Branch:** `feat/T005-financial-calculations`

**Approved limitations:** None.

**Still to verify:** pull request checks, preview, merge, and production
