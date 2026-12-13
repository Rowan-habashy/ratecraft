# Report, Charts, and Simulator

[← System Design index](README.md)

## Report and charts

```mermaid
flowchart LR
  RD[Report data] --> Cards[Summary cards]
  RD --> Tables[Inputs and breakdowns]
  RD --> Rec[Recommendation and minimum offer]
  RD --> CD[Chart data] --> Charts
```

| Chart | Data | Form | Without an offer |
| --- | --- | --- | --- |
| Price composition | Labor, contingency, expense recovery | Stacked bar | Shown |
| Price and offer comparison | Estimated price, offer, minimum acceptable offer | Bars from zero | Two bars, no offer |
| Earnings breakdown | Commission, project expenses, net earnings | Horizontal bars around zero. A negative net amount is on the other side of the line (OQ-35) | Not shown |
| Target achievement | Percentage of target | Progress bar, stopped at 0% and 100% | Not shown |

Values become native numbers only to set bar lengths. Labels use the formatted Decimal values. Every chart has a text equivalent and does not rely on color alone. The progress bar stops at its ends, while its text always shows the true percentage, such as −1.1% or 111.8%.

**Pricing-only reports** omit every offer section and state that no offer was provided. The report decides this from whether offer results exist, never from a zero value.

## Negotiation simulator

- The only simulation data in state is the simulated offer text, stored apart from the original inputs. The action that changes it cannot change anything else, which ensures INV-12.
- With an original offer, the field starts with that amount. Without one, it starts empty.
- If the user empties the field, it stays empty and no simulation is active. Reset brings back the original offer.
- The simulation is active as defined in BR-17. Values are compared as numbers, so 2000 and 2000.00 are equal.
- Original results stay in place. Simulated results appear in a separate area labeled "Simulated", beside the original ones when they exist.
- Invalid text shows an error and no simulated results.
