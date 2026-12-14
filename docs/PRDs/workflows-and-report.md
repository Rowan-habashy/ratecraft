# Workflows, Session, and Report

[← PRD index](README.md)

## Workflows

**Primary:** Home → step 1 (goals and rate) → step 2 (project and price) → step 3 (offer) → report → simulator → PDF.

| Alternative | Flow |
| --- | --- |
| No offer | Step 3 left blank → pricing-only report; the simulator starts empty |
| Existing rate | Entered in step 2 → warnings if it is too low → continue normally |
| Edit | Report → relevant step → change → "Update report" → report. Other inputs kept, simulation reset on change |
| Refresh | Same screen, inputs, and simulation restored |
| Cancel or Start over | Confirm → everything cleared → home |
| Validation error | Stay on the step → correct → continue |
| Export failure | Error shown → report unchanged → try again |

```mermaid
stateDiagram-v2
  [*] --> Home
  Home --> Step1: Start
  Step1 --> Step2: Continue, valid
  Step2 --> Step1: Back
  Step2 --> Step3: Continue, valid
  Step3 --> Step2: Back
  Step3 --> Report: Continue, valid or blank offer
  Report --> Step1: Edit goals
  Report --> Step2: Edit project
  Report --> Step3: Edit offer
  Step1 --> Report: Update report
  Step2 --> Report: Update report
  Report --> Report: Simulate, reset, export
  Step1 --> Home: Cancel confirmed
  Step2 --> Home: Cancel confirmed
  Step3 --> Home: Cancel confirmed
  Report --> Home: Start over confirmed
```

"Update report" appears only when a step was opened from the report. It is the main action there (OQ-34). In steps 1 and 2, Continue stays beside it as a secondary action; in step 3 it replaces Continue.

## Session behavior

- One session exists per browser tab, held in Session Storage for recovery only (UX-02).
- Recovery restores the screen, all inputs as typed, and the simulated offer. Results are recalculated, not restored.
- Damaged or unrecognized data is discarded with a notice. If storage is blocked, the app works without recovery and says so.
- Cancel and Start over always ask first, then remove everything (UX-01, OQ-07).
- The theme choice is separate from the session: it is remembered between visits in Local Storage, and Cancel and Start over do not change it (OQ-13). It is the only value kept there.
- The browser Back button leaves the app because there are no page addresses per step (OQ-09). Returning in the same tab restores the session.

## Key figures

Approved as OQ-26. A figure appears only when every input it needs is valid (INV-13).

| Place | Figures |
| --- | --- |
| Step 1 | Target hourly earnings, minimum gross hourly rate |
| Step 2 | Price breakdown and estimated project price, minimum acceptable offer, existing rate warnings |
| Step 3, with a valid offer | Net project earnings, effective hourly earnings, recommendation with its reasons |
| Report summary cards | Minimum gross hourly rate, estimated project price, minimum acceptable offer, and, with an offer, effective hourly earnings |

All other results appear in the report sections below the cards.

## Slider range

The simulator's slider covers the amounts around the user's own figures (OQ-42). It only helps to enter an offer: every valid offer can be typed.

| Part | Rule | Reference example, offer $2,000.00 |
| --- | --- | --- |
| Start | $0.01, the smallest offer | $0.01 |
| End | 1.5 times the largest of `P`, `M`, and `O`, rounded up to two significant digits, in whole cents, and at most the largest valid offer | 1.5 × 2,463.15 = 3,694.73 → **$3,700.00** |
| Step | A tenth of the unit of the second digit, at least $0.01 | **$10.00** |

After the start, the positions are multiples of the step. With an original offer, the range does not change while simulating.

## Report and PDF content

The creation date is the device's current date when the report is shown or exported (OQ-29).

| Content | Offer report | Pricing-only | In the PDF |
| --- | --- | --- | --- |
| Title, creation date, USD and before-taxes note | Yes | Yes | Yes |
| Financial inputs | Yes | Yes | Yes, as static values |
| Summary cards | Yes | Pricing cards only | Yes |
| Hourly rate and warnings | Yes | Yes | Yes |
| Price breakdown and composition chart | Yes | Yes | Yes |
| Price and offer comparison chart | Price, offer, minimum | Price, minimum | Yes |
| Earnings breakdown and chart | Yes | No | Yes, when shown |
| Line chart of hourly earnings by offer, in the simulator | Yes | When active | Yes, when shown |
| Target achievement | Yes | No | Yes, when shown |
| Recommendation and reasons | Yes | No | Yes, when shown |
| Minimum acceptable offer | Yes | Yes | Yes |
| Simulated offer, results, and recommendation | When active | When active | When active, labeled "Simulated" |
| Comparison of original and simulated | When active | No | When active |
| Buttons, editable fields, tooltips | Yes | Yes | No |

The PDF uses US Letter pages, keeps the report's visual identity in the Light theme whichever theme is active (OQ-14), and never splits a card, chart, or table row. "Private" means it is generated on the device; the file is not password-protected, so the user is responsible for where it is kept.
