# Financial Rules

[← PRD index](README.md)

## Business rules and formulas

`up()` rounds up to the next cent. `near()` rounds to the nearest cent, with halves away from zero. Everything else is exact.

### Hourly rate

| Rule | Definition | Reference example |
| --- | --- | --- |
| **BR-01** Target hourly earnings | `T = (I + X) ÷ Hm`, kept exact; displayed as `near(T)` | (5,000 + 500) ÷ 120 = 45.8333… → **$45.83** |
| **BR-02** Minimum gross hourly rate | `R = up( (I + X) ÷ (Hm × (1 − c)) )` | 5,500 ÷ 108 = 50.9259… → **$50.93** |

### Project price

| Rule | Definition | Reference example |
| --- | --- | --- |
| **BR-03** Applied hourly rate | `A = A₀` if given, otherwise `R` | $50.93 |
| **BR-04** Labor charge | `L = up(A × H)` | 50.93 × 40 = **$2,037.20** |
| **BR-05** Contingency | `C = up(L × k)`; applies to labor only | 2,037.20 × 0.10 = **$203.72** |
| **BR-06** Expense recovery | `B = up(E ÷ (1 − c))` | 200 ÷ 0.90 = 222.222… → **$222.23** |
| **BR-07** Estimated project price | `P = L + C + B` | **$2,463.15** |

### Offer evaluation

| Rule | Definition | Example: offer $2,500.00 |
| --- | --- | --- |
| **BR-08** Commission amount | `K = near(O × c)`, on the whole offer, expenses included | **$250.00** |
| **BR-09** Net project earnings | Displayed: `O − K − E`. Exact: `N = O × (1 − c) − E` | **$2,050.00** |
| **BR-10** Effective hourly earnings | `F = N ÷ H`, kept exact; displayed as `near(F)` | **$51.25** |
| **BR-11** Minimum acceptable offer | `M = up( ((I + X) × H + E × Hm) ÷ (Hm × (1 − c)) )` | **$2,259.26** |
| **BR-12** Break-even offer | Equal to `B` | $222.23 |
| **BR-14** Target achievement | `F ÷ T × 100`, rounded **down** to 0.1% | **111.8%** |

BR-11 is the same as `up( (T × H + E) ÷ (1 − c) )`, written with a single division. This matters: dividing in stages can add a false cent (AC-07.6).

### BR-13 — Recommendation

| Condition on exact values | Same condition in whole cents | Recommendation |
| --- | --- | --- |
| `N < 0` | `O < B` | **Consider rejecting** |
| `N ≥ 0` and `F < T` | `B ≤ O < M` | **Negotiate** |
| `F ≥ T` | `O ≥ M` | **Consider accepting** |

The second and third columns always agree, so a recommendation can be checked by comparing three amounts. Each explanation states the effective hourly earnings, the target, the gap to `B` or `M`, and that the decision is the freelancer's.

### Other rules

- **BR-15 — Existing rate warnings.** If `A₀ < R`, warn that the rate is below the minimum. If `P < M`, warn that the estimated price is below the minimum acceptable offer. Warnings never block the user.
- **BR-16 — No offer.** Without an offer, `K`, `N`, `F`, target achievement, and the recommendation do not exist. They are never shown as zero. `T`, `R`, `P`, and `M` do not depend on an offer and are always shown.
- **BR-17 — Simulation.** A simulation replaces only `O` with `Os` and applies the same rules. It is *active* only when `Os` is valid and differs from the original offer, or when there is no original offer. Changing any wizard input resets it.
- **BR-18 — Currency and taxes.** All amounts are USD and before taxes, and the report says so.

### Calculation dependencies

```mermaid
flowchart LR
  subgraph S1[Step 1 inputs]
    I[Income] 
    X[Monthly expenses]
    Hm[Billable hours]
    c[Commission]
  end
  subgraph S2[Step 2 inputs]
    A0[Existing rate, optional]
    H[Project hours]
    k[Contingency]
    E[Project expenses]
  end
  O[Customer offer, optional]

  I & X & Hm --> T[Target hourly earnings]
  T & c --> R[Minimum gross rate]
  R & A0 --> A[Applied rate]
  A & H --> L[Labor]
  L & k --> C[Contingency charge]
  E & c --> B[Expense recovery = break-even offer]
  L & C & B --> P[Estimated project price]
  T & H & E & c --> M[Minimum acceptable offer]
  O & c & E --> N[Net project earnings]
  N & H --> F[Effective hourly earnings]
  F & T --> TA[Target achievement]
  O & B & M --> Rec[Recommendation]
```

### Why nothing is counted twice

- **Monthly expenses** enter once, through `T`. They are not a price line and are not subtracted from the offer.
- **Project expenses** enter the price once, through `B`, and are subtracted from the offer once, in `N`.
- **Commission** is built into `R` and `B`, so it is never added as a price line. From an offer, it is subtracted once.

A cost must therefore be entered as either a monthly or a project expense, not both. RateCraft cannot detect this, so the field help explains it.

## Edge cases

| Situation | Behavior |
| --- | --- |
| Commission 0% | Formulas apply unchanged. `R` can still be a cent above `T` because it rounds up |
| No project expenses | `B` is $0.00. No valid offer is below break-even, so *Consider rejecting* cannot occur |
| Offer a fraction of a cent short of break-even ($222.22) | Net earnings display $0.00, but the exact value is −$0.002: *Consider rejecting*, explained as "$0.01 below break-even" |
| Offer $0.01 below the minimum ($2,259.25) | Effective earnings and target both display $45.83: *Negotiate*, explained as "$0.01 below the minimum acceptable offer" |
| Offer above the minimum but below the estimated price | *Consider accepting*. The target is met, but the contingency is partly or fully given up |
| Existing rate below the minimum | Allowed with warnings. The target does not change |
| Target below half a cent | Shown as "less than $0.01", never $0.00 |
| Very small offer | Net earnings can be a cent while effective hourly earnings display $0.00 |
| Results in the billions | Shown in full, without scientific notation |
| Extra work beyond the estimate | Not predicted. Users can edit hours and recalculate |

## Invariants

These hold for every valid input and are suitable for automated tests across many generated inputs.

| ID | Invariant |
| --- | --- |
| INV-01 | `L + C + B = P` exactly, as displayed |
| INV-02 | `O − K − E` equals the displayed net project earnings exactly |
| INV-03 | An offer of `M` gives *Consider accepting*; an offer of `M − $0.01`, if valid, does not |
| INV-04 | The recommendation from exact values equals the one from comparing `O` with `B` and `M` |
| INV-05 | `B ≤ M` |
| INV-06 | If the applied rate is at least `R`, then `P ≥ M` |
| INV-07 | *Consider accepting* never appears with displayed effective earnings below the displayed target |
| INV-08 | Target achievement of 100.0% or more appears only with *Consider accepting* |
| INV-09 | Raising the offer never lowers net earnings or worsens the recommendation |
| INV-10 | Contingency never changes `T`, `R`, `B`, or `M`. An existing rate never changes `T`, `R`, or `M` |
| INV-11 | Identical inputs always give identical results |
| INV-12 | A simulation never changes an original input or result |
| INV-13 | No result is shown from missing or invalid inputs |
