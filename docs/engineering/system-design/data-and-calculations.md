# Data Structures and Financial Calculations

[← System Design index](README.md)

## Data structures

Described by content. Exact types are defined in `types/` during implementation.

| Structure | Contents | Stored |
| --- | --- | --- |
| **Input drafts** | Nine fields as typed text: income, monthly expenses, billable hours, commission, existing rate, project hours, contingency, project expenses, offer | Yes |
| **Session state** | Screen (home, step 1, 2, or 3, report), whether the step was opened from the report, input drafts, simulated offer text | Yes |
| **Stored session** | Session state plus a format version, under one key | Yes |
| **Valid inputs** | Decimal values; existing rate and offer may be absent | No |
| **Pricing results** | Target, minimum rate, applied rate and its source, labor, contingency, expense recovery, price, minimum acceptable offer, warnings | No |
| **Offer results** | Offer, commission, net earnings, effective hourly earnings, target achievement | No |
| **Recommendation** | Decision, threshold used, and gap in cents | No |
| **Report data** | Inputs and pricing results; offer results and recommendation for the original offer, the simulated offer, both, or neither | No |

Pricing results and offer results are separate, so a pricing-only report has *no* offer results instead of empty or zero ones (BR-16).

## Financial calculations

The financial helpers follow [TDR-03](../../TDRs/TDR-03-financial-precision-with-decimaljs.md) and [TDR-06](../../TDRs/TDR-06-shared-financial-helper-functions.md).

```mermaid
flowchart LR
  VI[Valid inputs] --> PR[Pricing calculation]
  PR --> PRes[Pricing results]
  VI --> OE[Offer calculation]
  PRes --> OE
  O1[Original offer] --> OE
  O2[Simulated offer] --> OE
  OE --> ORes[Offer results]
  ORes --> RC[Recommendation rules]
  PRes --> RC
  RC --> Rec[Recommendation]
```

- The offer calculation runs once for the original offer and once for an active simulation, using the same function.
- Intermediate values stay exact. Rounding happens only where a rule states it.
- Each result uses one final division, as written in BR-02, BR-06, and BR-11. Effective earnings and target achievement follow the same principle.
- The recommendation returns a decision, the threshold used, and the gap in cents. Report components turn these into sentences.
- The results hook calls these helpers with validated inputs. It runs once per page and passes results down, and recalculates only when an input changes.
- Display rounding never feeds back into a calculation.
- Amounts are formatted from Decimal text, so very large values keep every digit.
