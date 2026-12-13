# Terminology and Inputs

[← PRD index](README.md)

## Terminology

| Term | Meaning |
| --- | --- |
| Desired monthly income | What the freelancer wants each month after business expenses and before taxes |
| Monthly business expenses | Recurring costs of being in business, not tied to one project |
| Monthly billable hours | Hours per month that customers pay for |
| Platform commission | Percentage the platform keeps from everything the customer pays |
| Target hourly earnings (financial target) | What must remain per billable hour **after commission**, to cover income **and** monthly business expenses |
| Minimum gross hourly rate | Lowest rate, before commission, that meets the target |
| Existing hourly rate | Optional rate the freelancer already charges customers, before commission |
| Applied hourly rate | Rate used for project pricing: the existing rate if given, otherwise the minimum gross rate |
| Project expenses | Costs that exist only because of this project |
| Expense recovery | Amount charged so that project expenses are fully recovered after commission |
| Contingency | Percentage added to labor for uncertainty |
| Estimated project price | What RateCraft suggests quoting, contingency included |
| Customer offer | Total the customer proposes to pay, before commission |
| Net project earnings | Offer after commission and project expenses. Monthly expenses are **not** subtracted |
| Effective hourly earnings | Net project earnings per project hour |
| Minimum acceptable offer | Lowest offer that meets the target. Also called the minimum counteroffer. Contingency excluded |
| Break-even offer | Lowest offer that does not leave negative net project earnings |
| Target achievement | Effective hourly earnings as a percentage of the target |

## Inputs and limits

Approved as OQ-03 (BD-08, BD-09). All inputs accept at most two decimal places.

| Symbol | Input | Step | Minimum | Maximum | Required | Reason for the limits |
| --- | --- | --- | --- | --- | --- | --- |
| `I` | Desired monthly income | 1 | $1.00 | $1,000,000.00 | Yes | Keeps the target above zero, so achievement can always be calculated |
| `X` | Monthly business expenses | 1 | $0.00 | $1,000,000.00 | Yes | A freelancer may have none |
| `Hm` | Monthly billable hours | 1 | 1.00 | 744.00 | Yes | 744 is every hour in a 31-day month; above zero prevents division by zero |
| `c` | Platform commission | 1 | 0% | 50% | Yes | 100% would divide by zero; 50% already doubles prices |
| `A₀` | Existing hourly rate | 2 | $1.00 | $10,000.00 | No | Catches typing errors |
| `H` | Project hours | 2 | 0.01 | 10,000.00 | Yes | Smallest value BD-08 allows; about five years of full-time work |
| `k` | Contingency | 2 | 0% | 100% | Yes | Can at most double labor |
| `E` | Project expenses | 2 | $0.00 | $1,000,000.00 | Yes | A project may have none |
| `O` | Customer offer | 3 | $0.01 | $100,000,000.00 | No | Blank means no offer; zero is not an offer |
| `Os` | Simulated offer | Report | $0.01 | $100,000,000.00 | No | Same rule as the customer offer |

In formulas, percentages are fractions (10% = 0.10). There is **one** commission rate for the whole session (OQ-04).

Limits apply to inputs, not results. In extreme cases, the minimum acceptable offer can be higher than the largest offer that can be entered. It is still shown correctly but cannot be simulated.
