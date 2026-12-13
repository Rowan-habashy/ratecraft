# T006 — Implement input validation

**Status:** Completed

## What

Inputs arrive as text. Nothing missing, malformed, or out of range may reach a calculation.

**Expected outcome:** each of the nine inputs and the simulated offer is converted to an exact value, an explicit absence, or one clear error.

**In scope**

- Schemas for all inputs, including optional fields
- Error messages with the allowed range
- Validation of one field, of one step, and of all inputs

**Out of scope**

- Showing errors and moving focus: [T008](T008-home-page-and-wizard-start.md)
- Stored session validation: [T007](T007-session-state-and-recovery.md)

## Why

Clear limits protect beginners from believable but wrong results (US-10). One definition keeps the wizard and the simulator consistent.

## How

1. Install `zod` in `frontend/`, as approved in [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md). A copy is already present only because a lint tool uses it, so it must be listed as our own dependency.
2. Define the type of the nine input drafts, as text, in `types/`. [T007](T007-session-state-and-recovery.md) reuses it for the session.
3. Build the schemas in `schemas/`, in the order of checks shown in [Validation and state](../system-design/validation-and-state.md). Each check stops the later ones, so that a value gives exactly one error. Zod continues after a failed text check unless it is told to stop: without this, "abc" gives two errors.
4. Read the limits and the number of decimal places from `constants/input-limits.ts`. No limit is written in `schemas/`. Use one offer schema for the wizard and the simulator.
5. Accept only digits and at most one decimal point, after removing spaces around the value (DD-02). Check the text itself, before creating a number:
   - A sign is a format error, so −0.01 is rejected as not a plain number.
   - ".5", "5.", and "007" are plain numbers. "." alone is not.
   - Count the decimals as typed. "120.500" has three, and is an error.
6. Create Decimal values with `createDecimal`, and never round. Return the existing types: `RateInputs` for step 1 and `PricingInputs` for steps 1 and 2. A blank optional field is `undefined`.
7. Write one message for each kind of error, in the style of [Components](../design-system/components.md): what is wrong and what is allowed, such as "Enter hours between 1 and 744".
   - Build the limits in messages from `constants/`, with the number formats of `helpers/formatting`.
   - The range message of an optional field also says that it can be left blank. For an offer of 0, AC-08.6 requires this.
   - Never put the typed value in a message or a log.
8. State which inputs belong to which step in one place. Offer validation of one field, one step, and all inputs, so that step 1 can show results while later steps are still empty. The errors of a step are returned by field, in the order of the [inputs table](../../PRDs/terminology-and-inputs.md#inputs-and-limits), so that the first invalid field can be found.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Inputs and limits](../../PRDs/terminology-and-inputs.md#inputs-and-limits) | No Change Required | All limits are approved |
| [Validation and state](../system-design/validation-and-state.md) | No Change Required | The order of checks is defined |
| [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md) | No Change Required | The approach is defined |
| [Components](../design-system/components.md) | No Change Required | The style of error messages is defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** `558334b`, reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-01, JTBD-03
- **Stories and criteria:** US-10: AC-10.1 to AC-10.11. Prepares AC-08.6, AC-09.5, and AC-10.12 to AC-10.15
- **Requirements and rules:** FR-06, NFR-03, INV-13
- **Decisions:** BD-08, BD-09, OQ-03, DD-01, DD-02, OQ-20, OQ-31, [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **Design System:** [Components](../design-system/components.md)
- **Engineering Standards:** [Code quality](../engineering-standards/code-quality.md), [Testing](../engineering-standards/testing.md), [Reliability and security](../engineering-standards/reliability-and-security.md)

## Dependencies

- [T005](T005-financial-calculations.md): provides limits, types, and the Decimal configuration

## Acceptance Criteria

- [x] **1.** Every value in AC-10.1 to AC-10.9 is accepted at the limits and rejected just outside them.
- [x] **2.** 120.555 gives an error about two decimal places and is not rounded (AC-10.10).
- [x] **3.** "abc", "1e5", "1,000", "$50", and "Infinity" give the plain number error (AC-10.11).
- [x] **4.** Blank is a required error for required inputs and an absence for the existing rate and offer. An offer of 0 gives an error that mentions $0.01 or leaving it blank.
- [x] **5.** Changing a limit in `constants/` changes both the check and the message.
- [x] **6.** All branches and functions in the schema files are covered.
- [x] **7.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | One test for each value in the table, for the simulated offer too. Every accepted value is also compared with its exact Decimal. Limits are written out from US-10, never read from `constants/`: T005 showed that no test notices a wrong limit yet | Unit |
| 2 | Unit test, also for "120.500", and for 0.999 income, which is a decimals error and not a range error | Unit |
| 3 | Unit test for each, and for "1.2.3", ".", "-1", "−1", "+1", and "1 000". Each gives exactly one error. ".5", "5.", "007", and " 5 " are accepted | Unit |
| 4 | Unit tests, also for text with only spaces. One step and all inputs: valid, blank optional fields, several errors in order, and step 1 valid while later steps are empty | Unit |
| 5 | Review: no limit value appears in `schemas/`. Change one limit temporarily, and confirm that the check and the message both follow | Manual |
| 6 | Coverage report | Unit |
| 7 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** documentation and code at `558334b`.
- **Main findings:**
  - The limits, input types, and Decimal configuration from T005 are in production. No schema exists yet. Coverage thresholds for `schemas/` are already configured.
  - All limits agree between US-10, the inputs table, and `constants/input-limits.ts`.
  - Tried with Zod 4.6.7 outside the project: several errors for one value unless each check stops the next, and exactly one when it does. Its error text did not contain the typed value.
  - Zod adds about 25 kB compressed when the first screen uses it (T008). It was approved in TDR-02, and T015 measures performance.
  - The plan did not say who defines the input drafts, how ".5" and "120.500" are treated, or that tests must not read the limits from the code.
- **Changes made:** all steps; documentation impact, references, and verification. Scope and acceptance criteria are unchanged.
- **Decisions:** none needed. The refinements follow from DD-02, AC-08.6, AC-10.10, and the order of checks.
- **Definition of Ready:** all applicable checks passed. Not applicable: D4 and D5, because the task has no component or state. TR4: T005 is completed in production; its record is in [Rowan-habashy/ratecraft#8](https://github.com/Rowan-habashy/ratecraft/pull/8), which must be merged before implementation starts.
- **Remaining:** nothing.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW (CR-001)

**Summary:** `PLAIN_NUMBER` in `input-schemas.ts` can now match a text in only one way. A new test checks 200,000 digits followed by a letter. It failed before the change, after 15 seconds, and takes 1 ms after it. `npm run check` passed with 230 tests.

### 2026-12-13 — READY_FOR_REVIEW

**Started from:** Ready, branch `feat/T006-input-validation` from `01df6f0`. `npm run check` passed with 147 tests before the first change.

**Summary:** typed text becomes an exact value, an explicit absence, or one clear error, for one field, one step, or all inputs. No screen uses this yet.

**Files** (in `frontend/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `src/schemas/input-schemas.ts` | Created | Checks, messages, the inputs of each step, and the validation functions |
| `src/types/inputs.ts` | Created | Input drafts and validation results |
| `src/helpers/formatting.ts` | Modified | `formatNumber`, for limits without a unit. Percentages and hours now use it; their output is unchanged |
| `src/tests/unit/input-schemas.test.ts` | Created | Limits, formats, messages, and steps |
| `src/tests/unit/formatting.test.ts` | Modified | `formatNumber` |
| `src/tests/setup/input-drafts.ts` | Created | Reference inputs as typed, for tests |
| `package.json`, `package-lock.json` | Modified | `zod` 4.6.7 |

**Decisions applied:** BD-08, BD-09, OQ-03, OQ-20, OQ-31, DD-01, DD-02, TDR-02, TDR-05

**Messages**

| Error | Text |
| --- | --- |
| Required | "This field is required. Enter billable hours between 1 and 744" |
| Format | "Enter a plain number such as 1000.50, without commas or symbols" |
| Decimals | "Enter a number with at most 2 decimal places" |
| Range | "Enter billable hours between 1 and 744" |
| Range, optional field | "Enter an offer between $0.01 and $100,000,000.00, or leave it blank" |

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Evidence in `input-schemas.test.ts` | Status |
| --- | --- | --- |
| 1 | AC-10.1 to AC-10.9: every value in the table, with exact results. −0.01 is rejected as not a plain number. The simulated offer uses the same schema as the offer | Passed |
| 2 | AC-10.10: four values, including 120.555 and 120.500 | Passed |
| 3 | AC-10.11: the five documented values and twelve more, each with one error | Passed |
| 4 | AC-10.12 for all required fields; blank optional fields; offer of 0 | Passed |
| 5 | No limit in `schemas/`. With 744 changed to 800 in a temporary copy, 744.01 was accepted, and the message for 0.99 changed | Passed |
| 6 | The thresholds of 100% for `schemas/` hold | Passed |
| 7 | Confirmed at finalization | Not Executed |

**Tests added or updated:** 82 added.

**Commands run**

| Command | Result |
| --- | --- |
| `npm run check` | Passed; 229 tests, 0 failed |
| `npm audit` | 0 vulnerabilities |

**Further checks, outside the project**

- 108,000 random texts, 12,000 for each field, compared with a separate checker in Python that uses whole numbers: no difference in value or kind of error.
- Twelve deliberate changes in a temporary copy, five of them to the constants. Ten were caught. An eleventh showed that no test had a value with two errors; "1,000.555" was added and catches it. The twelfth, removing the stop after the decimals check, changes nothing, because Zod already skips the conversion after an error.

**Manual checks:** None needed. Nothing is visible yet.

**Not executed:** None, apart from criterion 7.

**Self-review:** the type check showed that a blank existing rate could have been missing from the result instead of explicitly absent. Corrected, and tested.

**Handoff checklist:** H1 to H3, H5 to H9, H11, and H12 passed. H4 passed for the style of messages only. Not applicable: H10 (no deviations).

**Limitations:** messages show limits in US format with commas, as the Design System requires, although commas are not accepted as input (DD-02). The format message says so.

**For the reviewer:** start with `createNumberSchema` and the two functions after it. The order and stopping of the checks matter most.

## Code Review Record

### 2026-12-13 — APPROVED (re-review of CR-001)

**Scope:** in `frontend/`, only the pattern in `input-schemas.ts` and one new test in `input-schemas.test.ts` changed since the review below.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | The new test fails with the old pattern and passes with the new one. The 108,000 random texts of the implementation still give no difference from the separate checker |

**New findings:** None. `npm --prefix frontend run check` passed with 230 tests. The approval checklist and remaining risks are unchanged.

**Next action:** `finalize-task`.

### 2026-12-13 — APPROVED

**Scope:** first review of the uncommitted work on `feat/T006-input-validation`, based on `01df6f0`. The same session implemented it, so this review is not fully independent. No requirement, decision, or standard changed since grooming.

**Files reviewed:** all files in the Implementation Record, completely. The only dependency change is `zod` 4.6.7, as approved in TDR-02.

**Findings**

#### CR-001 — Very long text with a wrong character is slow to check
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Reliability · **Status:** Open
- **Location:** `frontend/src/schemas/input-schemas.ts:18`, `PLAIN_NUMBER`
- **Problem and evidence:** The pattern can divide a row of digits between its two digit parts in many ways, and tries all of them before it rejects the text. Digits followed by one letter took 0.04 s with 10,000 characters, 0.9 s with 50,000, and 3.8 s with 100,000. Time grows with the square of the length.
- **Expected / actual:** The format error appears at once for any text / the page would freeze for seconds
- **Impact:** Only after pasting tens of thousands of digits by accident. Real amounts are not affected, and the result is still correct. Because the text is saved as typed, the delay would return after a refresh.
- **Source:** [Reliability and security](../engineering-standards/reliability-and-security.md), field text is untrusted
- **Recommended fix:** Allow digits after the point only if there is a point, so that there is one way to match: `/^(\d+(\.\d*)?|\.\d+)$/`. It took under 1 ms for 50,000 digits, and gave the same decision for all 97,656 texts of up to seven characters from "0", "1", "9", ".", and "x".
- **Verify by:** A unit test that 100,000 digits followed by a letter give the format error, and a timing before and after the change.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Expected values in the tests compared with US-10; tests run | Every limit is accepted, and every value just outside is rejected | Passed |
| 2 | Tests run | Decimals error, not rounded | Passed |
| 3 | Tests run | Format error for all five, and only one error | Passed |
| 4 | Tests run; complete sets of inputs followed to the results | Required error, explicit absence, and the offer message as documented | Passed |
| 5 | Code read; the two limit changes in the Implementation Record, not repeated | No limit in `schemas/`. Check and message both read the constants | Passed |
| 6 | Coverage thresholds | 100% of branches and functions | Passed |
| 7 | Finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 229 tests passed; build without warnings | Passed |
| `npm audit`, `npm ci --dry-run` | 0 vulnerabilities; lockfile consistent | Passed |
| Typed text followed through validation, calculation, and recommendation, for seven sets of inputs | The documented amounts of AC-03.1, AC-03.5, AC-03.7, AC-04.3, AC-06.1, AC-06.7, and AC-08.1 | Passed |
| Four invalid texts in two fields | No message contains the typed text | Passed |
| Order of errors compared with the inputs table | Identical | Passed |
| Time for four kinds of text with up to 100,000 characters | One is slow: CR-001 | Passed, with a finding |

**Approval checklist:** A1 to A6, A11 to A14, and A16 passed. A9 passed for message style only. Not applicable: A7, A8, and A10 (no component, state, or screen), and A15 (no deviations).

**Approved deviations:** None.

**Remaining risks and limitations:** how messages look and are announced can only be checked when a screen shows them, in [T008](T008-home-page-and-wizard-start.md).

**Next action:** `finalize-task`. CR-001 may be corrected first, followed by a short re-review, or stay open.

## Finalization Record

### 2026-12-13 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#9](https://github.com/Rowan-habashy/ratecraft/pull/9), merged with the owner's approval on 2026-12-13 as `ea21324`
**Preview:** <https://ratecraft-git-feat-t006-input-v-3dc153-rowans-projects-7a8d847a.vercel.app>, commit `41c5b62`: loads, all three theme settings, Inter, and 360 px correct
**Production:** <https://ratecraft-one.vercel.app>, deployment of `ea21324` succeeded. It serves the same files as the reviewed build. All three theme settings, Inter, and 360 px correct; no console errors
**Definition of Done:** all checks passed, except DOD-03 (no user journey changes), which is not applicable
**Story status:** none changed. US-10 needs the fields that show these errors (T008, T009)
**Follow-ups:** None

### 2026-12-13 — READY_FOR_PR

**Review approval:** 2026-12-13, including the correction of CR-001. No file in `frontend/` changed after the re-review.

**Acceptance criteria:** 1 to 6 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 7 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 230 tests passed; formatting, lint, types, coverage thresholds, and build clean | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** DOD-01, DOD-02, and DOD-04 to DOD-09 passed. Not applicable: DOD-03, because no user journey changes.

**Documentation updated:** the task index. No other document needed a change.

**Related stories:** proves AC-10.1 to AC-10.11. US-10 is not complete, because no screen shows these errors yet.

**Branch:** `feat/T006-input-validation`

**Approved limitations:** None.

**Still to verify:** pull request checks, preview, merge, and production
