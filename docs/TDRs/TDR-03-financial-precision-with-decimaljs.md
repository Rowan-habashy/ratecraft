# TDR-03 — Financial precision with Decimal.js

[← TDR index](README.md)

**Status:** Accepted · **Requirements:** FR-01 to FR-05, NFR-01, NFR-03 · **Rules:** BR-01 to BR-14

**Context and problem.** Prices round up to cents, and recommendations change at a single cent. Small binary errors could therefore change a price or a decision. For example, in native numbers `0.1 + 0.2` is slightly more than `0.3`, and rounding that up gives a false extra cent.

| Alternative | For | Against |
| --- | --- | --- |
| **Decimal.js** | Decimal arithmetic, explicit precision and rounding, readable formulas | Extra dependency; slower than native numbers |
| Native numbers | No dependency, fastest | Binary errors exactly where decisions are made |
| Integer cents | Exact for adding money | Rates, percentages, and hours need division and other scales, so rounding rules still have to be built by hand |
| BigInt fractions | Fully exact | Custom arithmetic to write, test, and maintain |

**Decision and rationale.** Configure Decimal.js once, in `helpers/`, and use it for all financial values with this policy:

1. One dedicated Decimal configuration with **40 significant digits**; the library's global settings are not changed.
2. Inputs are created from text, never from native numbers.
3. Values stay exact until a rule in the PRD says to round. Only two money rounding functions exist: up to the cent, and nearest cent with halves away from zero.
4. **Each result uses a single, final division.** Dividing in stages can create a false cent: for $100 income, 60 billable hours, and 3 project hours, staged division gives $5.01 instead of $5.00, even at 40 digits.
5. Recommendations compare exact values, which is equivalent to comparing whole cents (BR-13).

With the approved limits, sums and products before the final division are far shorter than 40 digits and therefore exact.

**Trade-offs.** Formulas use method calls instead of operators. The speed difference is not noticeable for a few dozen operations per change.

**Risks and mitigations.** A developer mixes in native numbers → financial helpers accept and return only Decimal values. Formulas written in textbook form bring back the false cent → AC-07.6 is a permanent regression test.

**Consequences and limitations.** Values are converted to native numbers only to draw charts, never to calculate or show an amount.
