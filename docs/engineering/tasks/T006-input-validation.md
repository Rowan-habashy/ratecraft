# T006 — Implement input validation

**Status:** Planned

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

1. Install Zod. Build the schemas in `schemas/` in the order of checks shown in [Validation and state](../system-design/validation-and-state.md).
2. Read limits from `constants/`. Reuse one offer schema for the wizard and the simulator.
3. Accept digits and at most one decimal point, after removing spaces around the value (DD-02). A minus sign is therefore a format error. Check decimals before range, and never round.
4. Create Decimal values from the text, with the shared configuration.
5. Return errors that say what is wrong and what is allowed, in the style of [Components](../design-system/components.md). Never include the typed value in logs.
6. State which inputs belong to which step in one place, so that the wizard and session can ask whether a step is valid.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [Inputs and limits](../../PRDs/terminology-and-inputs.md#inputs-and-limits) | No Change Required | All limits are approved |
| [Validation and state](../system-design/validation-and-state.md) | No Change Required | The order of checks is defined |
| [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md) | No Change Required | The approach is defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-01, JTBD-01, JTBD-03
- **Stories and criteria:** US-10: AC-10.1 to AC-10.11. Prepares AC-08.6 and AC-10.12 to AC-10.15
- **Requirements and rules:** FR-06, NFR-03, INV-13
- **Decisions:** BD-08, BD-09, OQ-03, DD-01, DD-02, [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md)
- **Engineering Standards:** [Code quality](../engineering-standards/code-quality.md), [Reliability and security](../engineering-standards/reliability-and-security.md)

## Dependencies

- [T005](T005-financial-calculations.md): provides limits, types, and the Decimal configuration

## Acceptance Criteria

- [ ] **1.** Every value in AC-10.1 to AC-10.9 is accepted at the limits and rejected just outside them.
- [ ] **2.** 120.555 gives an error about two decimal places and is not rounded (AC-10.10).
- [ ] **3.** "abc", "1e5", "1,000", "$50", and "Infinity" give the plain number error (AC-10.11).
- [ ] **4.** Blank is a required error for required inputs and an absence for the existing rate and offer. An offer of 0 gives an error that mentions $0.01 or leaving it blank.
- [ ] **5.** Changing a limit in `constants/` changes both the check and the message.
- [ ] **6.** All branches and functions in the schema files are covered.
- [ ] **7.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | One test for each value in the table | Unit |
| 2 | Unit test | Unit |
| 3 | Unit test for each, and for "1.2.3" and "." | Unit |
| 4 | Unit tests | Unit |
| 5 | Review; no limit value appears in `schemas/` | Manual |
| 6 | Coverage report | Unit |
| 7 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
