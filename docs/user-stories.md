# User Stories

These stories turn the [Jobs To Be Done](jobs-to-be-done.md) of the [App Roles](app-roles.md) into testable capabilities. Rule and decision identifiers (BR, BD, UX, OQ, INV) are defined in the [PRD](PRDs/README.md). Both roles can use every capability; each story names the role that needs it most.

**US-01 to US-15 and US-19 are implemented. Every other story is currently: Not implemented.**

## Reference example

Unless a criterion says otherwise, it uses these inputs and results.

| Input | Value | | Result | Value |
| --- | --- | --- | --- | --- |
| Desired monthly income | $5,000.00 | | Target hourly earnings | $45.83 |
| Monthly business expenses | $500.00 | | Minimum gross hourly rate | $50.93 |
| Monthly billable hours | 120 | | Labor charge | $2,037.20 |
| Platform commission | 10% | | Contingency | $203.72 |
| Existing hourly rate | none | | Expense recovery | $222.23 |
| Project hours | 40 | | **Estimated project price** | **$2,463.15** |
| Contingency | 10% | | **Minimum acceptable offer** | **$2,259.26** |
| Project expenses | $200.00 | | Break-even offer | $222.23 |

## Overview

| ID | Story | Role | Job | Requirements | Status |
| --- | --- | --- | --- | --- | --- |
| US-01 | Calculate a sustainable hourly rate | ROLE-01 | JTBD-01 | FR-01 | Implemented |
| US-02 | Reassess pricing after a change | ROLE-02 | JTBD-02 | FR-01, FR-06 | Implemented |
| US-03 | Estimate a project price | ROLE-01 | JTBD-03 | FR-02 | Implemented |
| US-04 | Price a project with an existing rate | ROLE-02 | JTBD-02, JTBD-03 | FR-02 | Implemented |
| US-05 | See the real earnings of an offer | ROLE-02 | JTBD-04 | FR-03 | Implemented |
| US-06 | Get an explained recommendation | ROLE-01 | JTBD-04 | FR-04 | Implemented |
| US-07 | Know the minimum acceptable offer | ROLE-02 | JTBD-05 | FR-05 | Implemented |
| US-08 | Get a report without an offer | ROLE-01 | JTBD-03 | FR-03, FR-04, FR-07 | Implemented |
| US-09 | Be guided through the calculation | ROLE-01 | JTBD-01, JTBD-03 | FR-06 | Implemented |
| US-10 | Be protected from invalid inputs | ROLE-01 | JTBD-01, JTBD-03 | FR-01, FR-02, FR-03, FR-06 | Implemented |
| US-11 | Recover a session after refresh | ROLE-02 | JTBD-03, JTBD-04 | FR-06 | Implemented |
| US-12 | Cancel or start over safely | ROLE-01 | JTBD-07 | FR-06 | Implemented |
| US-13 | Understand the full financial picture | ROLE-02 | JTBD-04 | FR-07 | Implemented |
| US-14 | Simulate alternative offers | ROLE-02 | JTBD-05, JTBD-06 | FR-08 | Implemented |
| US-15 | Export the report as a PDF | ROLE-02 | JTBD-07 | FR-09 | Implemented |
| US-16 | Keep financial information private | ROLE-01 | JTBD-07 | FR-06, FR-09 | Not implemented |
| US-17 | Use RateCraft on any supported device | ROLE-01 | JTBD-01, JTBD-04 | FR-06, FR-07 | Not implemented |
| US-18 | Choose a light or dark appearance | ROLE-02 | JTBD-04, JTBD-06 | FR-06, FR-07, FR-08 | Not implemented |
| US-19 | See the result at a glance | ROLE-02 | JTBD-04 | FR-07, FR-09 | Implemented |
| US-20 | Explore offers visually | ROLE-02 | JTBD-05, JTBD-06 | FR-08, FR-09 | Not implemented |

---

## US-01 — Calculate a sustainable hourly rate

As a Beginner Freelancer, I want to calculate the hourly rate my goals require, so that I can charge enough to cover my expenses and reach my income.

**Role:** ROLE-01 · **Job:** JTBD-01 · **Requirements:** FR-01 · **Rules:** BR-01, BR-02 · **Status:** Implemented

- **AC-01.1 (both results):** Given the reference inputs for step 1, when they are valid, then target hourly earnings of **$45.83** and a minimum gross hourly rate of **$50.93** are both shown.
- **AC-01.2 (meaning of the target):** Given the results are shown, when the user reads the target, then its description states that it is after commission and before taxes, and that it must cover monthly business expenses as well as income.
- **AC-01.3 (no commission):** Given commission is 0%, when the rate is calculated, then the target is $45.83 and the gross rate is **$45.84**, because minimum prices round up.
- **AC-01.4 (fractional hours):** Given 120.50 billable hours, when the rate is calculated, then the target is **$45.64** and the gross rate is **$50.72**.
- **AC-01.5 (highest commission):** Given commission is 50%, when the rate is calculated, then the gross rate is **$91.67**.
- **AC-01.6 (smallest values):** Given income $1.00, expenses $0, 744 hours, and 0% commission, when the rate is calculated, then the gross rate is **$0.01** and the target is displayed as "less than $0.01" rather than $0.00.
- **AC-01.7 (largest values):** Given income and expenses of $1,000,000 each, 1 hour, and 50% commission, when the rate is calculated, then the target is **$2,000,000.00** and the gross rate is **$4,000,000.00**, in full and not in scientific notation.

## US-02 — Reassess pricing after a change

As an Established Freelancer, I want to change one financial input and see every dependent result update, so that I can tell whether my pricing still supports my goals.

**Role:** ROLE-02 · **Job:** JTBD-02 · **Requirements:** FR-01, FR-06 · **Rules:** BR-01, BR-02, BR-17 · **Decisions:** UX-03, OQ-07 · **Status:** Implemented

- **AC-02.1 (edit from the report):** Given a completed report, when the user chooses to edit a section, then the matching wizard step opens with all existing values filled in.
- **AC-02.2 (income change):** Given the reference report with a $2,500.00 offer (*Consider accepting*), when income is changed to $6,000 and the report is updated, then it shows target $54.17, gross rate $60.19, estimated price $2,870.59, minimum acceptable offer $2,629.63, and *Negotiate*.
- **AC-02.3 (hours change):** Given the same starting report, when billable hours are changed to 100, then it shows target $55.00, gross rate $61.12, estimated price $2,911.51, minimum acceptable offer $2,666.67, and *Negotiate*.
- **AC-02.4 (direct return):** Given an edit started from the report and all steps valid, when the user selects "Update report", then they return straight to the report without repeating later steps, and every other input is unchanged.
- **AC-02.5 (simulation reset):** Given an active simulation, when any wizard input value is changed, then the simulation is reset. When a step is opened and left without a change, the simulation is kept.
- **AC-02.6 (invalid edit):** Given an edit makes a value invalid, when the user selects "Update report", then they stay on the step, the error is shown, and no report with outdated or partial results is displayed.

## US-03 — Estimate a project price

As a Beginner Freelancer, I want a project price with a clear breakdown, so that I can quote an amount I can justify.

**Role:** ROLE-01 · **Job:** JTBD-03 · **Requirements:** FR-02 · **Rules:** BR-03 to BR-07 · **Status:** Implemented

- **AC-03.1 (breakdown):** Given the reference inputs, when the price is calculated, then labor $2,037.20, contingency $203.72, and expense recovery $222.23 are shown and add up exactly to **$2,463.15**.
- **AC-03.2 (contingency on labor only):** Given the reference inputs, when project expenses change from $200 to $0, then contingency stays $203.72 and the price becomes **$2,240.92**.
- **AC-03.3 (expenses cover commission):** Given $200 of expenses and 10% commission, when the price is calculated, then expense recovery is **$222.23**, with an explanation that the extra covers the commission charged on it.
- **AC-03.4 (no commission):** Given commission is 0%, when the price is calculated, then labor is $1,833.60, contingency $183.36, expense recovery $200.00, and the price **$2,216.96**.
- **AC-03.5 (no contingency, fractional hours):** Given 120.50 billable hours, 12.25 project hours, 10% commission, 0% contingency, and no expenses, when the price is calculated, then the price is **$621.32**.
- **AC-03.6 (no double counting):** Given any valid inputs, when the breakdown is shown, then monthly business expenses and commission are not added as separate price lines.
- **AC-03.7 (largest values):** Given the largest AC-01.7 inputs with 10,000 project hours, 100% contingency, and $1,000,000 of expenses, when the price is calculated, then it is **$80,002,000,000.00**, readable and not clipped.

## US-04 — Price a project with an existing rate

As an Established Freelancer, I want to price a project with the rate I already charge, so that I can see whether it still meets my financial target.

**Role:** ROLE-02 · **Job:** JTBD-02, JTBD-03 · **Requirements:** FR-02 · **Rules:** BR-03, BR-15 · **Decisions:** BD-07, OQ-05 · **Status:** Implemented

- **AC-04.1 (gross meaning):** Given the existing rate field, when the user reads it, then it is described as the rate customers pay before commission.
- **AC-04.2 (higher rate):** Given an existing rate of $60.00, when the price is calculated, then labor is $2,400.00, contingency $240.00, and the price **$2,862.23**, with no warning.
- **AC-04.3 (lower rate):** Given an existing rate of $45.00, when the price is calculated, then the price is **$2,202.23**, and two warnings appear: the rate is below the minimum of $50.93, and the price is below the minimum acceptable offer of $2,259.26. The user can still continue.
- **AC-04.4 (target kept):** Given any existing rate, when results are shown, then target hourly earnings stay $45.83 and the minimum acceptable offer stays $2,259.26.
- **AC-04.5 (rate boundary):** Given an existing rate of $50.93, then no rate warning appears. Given $50.92, then the rate warning appears.
- **AC-04.6 (rate removed):** Given an existing rate is cleared, when the price is recalculated, then the calculated rate of $50.93 is used again.

## US-05 — See the real earnings of an offer

As an Established Freelancer, I want to see what I would keep from a customer offer, so that I can judge the project on real earnings rather than the headline amount.

**Role:** ROLE-02 · **Job:** JTBD-04 · **Requirements:** FR-03 · **Rules:** BR-08, BR-09, BR-10 · **Status:** Implemented

- **AC-05.1 (positive):** Given an offer of $2,500.00, when it is evaluated, then commission is $250.00, net project earnings **$2,050.00**, and effective hourly earnings **$51.25**.
- **AC-05.2 (negative is valid):** Given an offer of $200.00, when it is evaluated, then net project earnings are **−$20.00** and effective hourly earnings **−$0.50**, shown as valid results and not as an error.
- **AC-05.3 (commission rounding):** Given an offer of $2,259.25, when it is evaluated, then commission of $225.925 is shown as **$225.93** and net earnings as **$1,833.32**.
- **AC-05.4 (lines agree):** Given any valid offer, when the breakdown is shown, then offer − commission − project expenses equals the displayed net project earnings exactly.
- **AC-05.5 (same hours):** Given project hours from step 2, when the offer is evaluated, then those hours are used and not requested again.

## US-06 — Get an explained recommendation

As a Beginner Freelancer, I want a recommendation with its reasons, so that I can avoid work that harms my finances and still decide for myself.

**Role:** ROLE-01 · **Job:** JTBD-04 · **Requirements:** FR-04 · **Rules:** BR-12, BR-13 · **Status:** Implemented

Each case uses the reference inputs; only the offer changes.

| Criterion | Offer | Net earnings shown | Effective hourly shown | Recommendation |
| --- | --- | --- | --- | --- |
| AC-06.1 | $200.00 | −$20.00 | −$0.50 | Consider rejecting |
| AC-06.2 (just below break-even) | $222.22 | $0.00 | $0.00 | Consider rejecting |
| AC-06.3 (break-even) | $222.23 | $0.01 | $0.00 | Negotiate |
| AC-06.4 | $2,000.00 | $1,600.00 | $40.00 | Negotiate |
| AC-06.5 (just below minimum) | $2,259.25 | $1,833.32 | $45.83 | Negotiate |
| AC-06.6 (minimum) | $2,259.26 | $1,833.33 | $45.83 | Consider accepting |
| AC-06.7 | $2,500.00 | $2,050.00 | $51.25 | Consider accepting |

- **AC-06.8 (explanation):** Given any recommendation, when it is shown, then it states the effective hourly earnings, the target, and the difference between the offer and the relevant threshold.
- **AC-06.9 (near boundaries):** Given $222.22, then the explanation says the offer is **$0.01 below break-even**. Given $2,259.25, then it says the offer is **$0.01 below the minimum acceptable offer**.
- **AC-06.10 (user decides):** Given any recommendation, when it is shown, then it says the final decision belongs to the freelancer.
- **AC-06.11 (deterministic):** Given the same inputs, when they are evaluated repeatedly, then the results, recommendation, and explanation are identical.
- **AC-06.12 (zero expenses):** Given project expenses of $0 and an offer of $0.01, when it is evaluated, then the recommendation is *Negotiate*, because net earnings are not negative.

## US-07 — Know the minimum acceptable offer

As an Established Freelancer, I want to know the lowest offer that meets my target, so that I can negotiate without going below it.

**Role:** ROLE-02 · **Job:** JTBD-05 · **Requirements:** FR-05 · **Rules:** BR-11 · **Status:** Implemented

- **AC-07.1 (value):** Given the reference inputs, when results are shown, then the minimum acceptable offer is **$2,259.26**.
- **AC-07.2 (truly the minimum):** Given any valid inputs, when the minimum is used as the offer, then the recommendation is *Consider accepting*. When the offer is $0.01 lower, it is not.
- **AC-07.3 (three amounts):** Given an offer of $2,000.00, when results are shown, then the estimated price $2,463.15, current offer $2,000.00, and minimum acceptable offer $2,259.26 have distinct labels and short definitions.
- **AC-07.4 (no contingency):** Given contingency changes from 10% to 0%, when results update, then the minimum acceptable offer stays $2,259.26, and it is explained as excluding contingency.
- **AC-07.5 (gap):** Given an offer of $2,000.00, when results are shown, then the report states that **$259.26** more is needed.
- **AC-07.6 (no false extra cent):** Given income $100, expenses $0, 60 billable hours, 0% commission, 3 project hours, and no project expenses, when the minimum is calculated, then it is **$5.00**, not $5.01.

## US-08 — Get a report without an offer

As a Beginner Freelancer, I want a complete pricing report before I have an offer, so that I can prepare a quote.

**Role:** ROLE-01 · **Job:** JTBD-03 · **Requirements:** FR-03, FR-04, FR-07 · **Rules:** BR-16 · **Decisions:** BD-05 · **Status:** Implemented

- **AC-08.1 (skip):** Given valid steps 1 and 2, when the user leaves the offer blank in step 3 and continues, then a pricing-only report is created without an error.
- **AC-08.2 (included):** Given a pricing-only report, when it is shown, then it contains the inputs, hourly results, price breakdown and composition chart, and minimum acceptable offer.
- **AC-08.3 (excluded):** Given a pricing-only report, when it is shown, then net earnings, effective hourly earnings, target achievement, and recommendation do not appear as zeros, placeholders, or estimates. The report says no offer was provided.
- **AC-08.4 (comparison chart):** Given a pricing-only report, when the comparison chart is shown, then it contains only the estimated price and the minimum acceptable offer.
- **AC-08.5 (add an offer later):** Given a pricing-only report, when the user edits step 3 and enters $2,500.00, then the full offer evaluation appears and all other inputs are kept.
- **AC-08.6 (zero is not blank):** Given an offer of $0, when the user continues, then an error explains that the offer must be at least $0.01 or left blank.

## US-09 — Be guided through the calculation

As a Beginner Freelancer, I want to complete the calculation in clear steps, so that I am not overwhelmed and always know what is left.

**Role:** ROLE-01 · **Job:** JTBD-01, JTBD-03 · **Requirements:** FR-06 · **Status:** Implemented

- **AC-09.1 (start):** Given the home page, when the user starts, then a full-screen wizard opens at step 1 of 3.
- **AC-09.2 (progress):** Given any step, when it is shown, then the current step number, its name, and the completed steps are visible and announced to assistive technology.
- **AC-09.3 (forward):** Given the current step is valid, when the user continues, then the next step opens. After step 3, the report opens.
- **AC-09.4 (back):** Given step 2 or 3, when the user goes back, then the previous step opens and all values, including unfinished ones, are kept.
- **AC-09.5 (live results):** Given all inputs needed for a result are valid, when one changes, then the result on that step updates without a submit action.
- **AC-09.6 (incomplete inputs):** Given an input needed for a result is missing or invalid, when the step is shown, then that result is absent rather than zero or outdated.

## US-10 — Be protected from invalid inputs

As a Beginner Freelancer, I want clear messages when a value cannot be used, so that I can correct it and trust the results.

**Role:** ROLE-01 · **Job:** JTBD-01, JTBD-03 · **Requirements:** FR-01, FR-02, FR-03, FR-06 · **Decisions:** BD-08, BD-09, OQ-03 · **Status:** Implemented

| Criterion | Input | Accepted at the limits | Rejected just outside |
| --- | --- | --- | --- |
| AC-10.1 | Desired monthly income | 1.00 and 1,000,000.00 | 0.99 and 1,000,000.01 |
| AC-10.2 | Monthly business expenses | 0 and 1,000,000.00 | −0.01 and 1,000,000.01 |
| AC-10.3 | Monthly billable hours | 1.00 and 744.00 | 0.99 and 744.01 |
| AC-10.4 | Platform commission | 0% and 50% | −0.01% and 50.01% |
| AC-10.5 | Project hours | 0.01 and 10,000.00 | 0 and 10,000.01 |
| AC-10.6 | Contingency | 0% and 100% | −0.01% and 100.01% |
| AC-10.7 | Project expenses | 0 and 1,000,000.00 | −0.01 and 1,000,000.01 |
| AC-10.8 | Existing hourly rate | blank, 1.00, and 10,000.00 | 0.99 and 10,000.01 |
| AC-10.9 | Customer or simulated offer | blank, 0.01, and 100,000,000.00 | 0 and 100,000,000.01 |

Commas in this table are for reading only; see AC-10.11.

- **AC-10.10 (too many decimals):** Given 120.555 hours, when the field is validated, then an error says at most two decimal places are allowed, and the value is not silently rounded.
- **AC-10.11 (not a plain number):** Given "abc", "1e5", "1,000", "$50", or "Infinity", when the field is validated, then an error asks for a plain number such as 1000.50.
- **AC-10.12 (required):** Given a required field is blank, when the user continues, then an error says it is required. A true zero must be entered as 0 where 0 is allowed.
- **AC-10.13 (message):** Given any invalid value, when the error is shown, then it is beside the field, says what is wrong and what is allowed, is linked to the field for assistive technology, and keeps what the user typed.
- **AC-10.14 (blocked):** Given any error on the current step, when the user continues, then they stay on the step, focus moves to the first invalid field, and no invalid value reaches a calculation.
- **AC-10.15 (recovery):** Given a field has an error, when the value is corrected, then the error clears and dependent results return without a reload.

## US-11 — Recover a session after refresh

As an Established Freelancer, I want my work restored if the page refreshes, so that I do not have to enter my figures again.

**Role:** ROLE-02 · **Job:** JTBD-03, JTBD-04 · **Requirements:** FR-06 · **Decisions:** UX-02, OQ-07 · **Status:** Implemented

- **AC-11.1 (wizard):** Given a partly completed step 2, including one invalid value, when the page is refreshed, then step 2 reopens with every value as typed and the same validation result.
- **AC-11.2 (report and simulation):** Given a report with an active simulation at $2,400.00, when the page is refreshed, then the same report and simulation return with identical results.
- **AC-11.3 (corrupt data):** Given the stored session is damaged or has an unknown format, when the app opens, then it is discarded, the home page opens, and a notice says the session could not be restored.
- **AC-11.4 (storage unavailable):** Given the browser blocks Session Storage, when the app is used, then everything else works and a notice says progress will not survive a refresh.
- **AC-11.5 (not a history):** Given a session in one tab, when RateCraft is opened in a new, unrelated tab, then the session is not shown there.

## US-12 — Cancel or start over safely

As a Beginner Freelancer, I want to be asked before my inputs are discarded, so that I do not lose my work by accident.

**Role:** ROLE-01 · **Job:** JTBD-07 · **Requirements:** FR-06 · **Decisions:** UX-01, OQ-07 · **Status:** Implemented

- **AC-12.1 (confirm):** Given any wizard step, when the user selects Cancel, then a dialog states that all inputs will be discarded.
- **AC-12.2 (keep working):** Given the dialog is open, when the user declines or presses Escape, then they return to the same step with nothing changed.
- **AC-12.3 (discard):** Given the dialog is open, when the user confirms, then all inputs, results, simulation, and stored session data are removed and the home page opens.
- **AC-12.4 (while editing):** Given a step opened from the report, when the user selects Cancel, then the same dialog states that the report will be discarded too.
- **AC-12.5 (start over):** Given the report, when the user selects "Start over", then the same confirmation applies and confirming has the same effect as AC-12.3.
- **AC-12.6 (nothing left behind):** Given a discarded session, when the page is refreshed or a new calculation starts, then no earlier value appears.

## US-13 — Understand the full financial picture

As an Established Freelancer, I want one report with results, breakdowns, and charts, so that I can judge an offer at a glance and check the details.

**Role:** ROLE-02 · **Job:** JTBD-04 · **Requirements:** FR-07 · **Rules:** BR-07, BR-09, BR-13, BR-14 · **Status:** Implemented

- **AC-13.1 (contents):** Given an offer of $2,500.00, when the report opens, then it shows inputs, summary cards, price breakdown and composition, price and offer comparison, earnings breakdown, target achievement, recommendation with reasons, and minimum acceptable offer.
- **AC-13.2 (composition):** Given the reference inputs, when the composition chart is shown, then its parts are labor $2,037.20, contingency $203.72, and expense recovery $222.23.
- **AC-13.3 (comparison):** Given an offer of $2,500.00, when the comparison chart is shown, then it compares $2,463.15, $2,500.00, and $2,259.26 on one scale that starts at zero.
- **AC-13.4 (earnings):** Given an offer of $2,500.00, when the earnings breakdown is shown, then it contains commission $250.00, project expenses $200.00, and net project earnings $2,050.00.
- **AC-13.5 (negative earnings):** Given an offer of $200.00, when the earnings breakdown is shown, then net earnings of −$20.00 appear on the negative side of a zero line and are not shown as a share of a whole.
- **AC-13.6 (achievement):** Given offers of $2,000.00, $2,259.25, $2,259.26, and $2,500.00, when target achievement is shown, then it is **87.2%**, **99.9%**, **100.0%**, and **111.8%**. For $200.00 it is **−1.1%**.
- **AC-13.7 (text equivalents):** Given any chart, when it is shown, then every value is also available as text and no meaning depends on color alone.
- **AC-13.8 (taxes):** Given any report, when it is shown, then it states that all amounts are in USD and before taxes.
- **AC-13.9 (extreme results):** Given inputs at the limits, when the report is shown, then values and charts remain readable, without overlap or clipping.

## US-14 — Simulate alternative offers

As an Established Freelancer, I want to try other offer amounts, so that I know the outcome of each before I reply to the customer.

**Role:** ROLE-02 · **Job:** JTBD-05, JTBD-06 · **Requirements:** FR-08 · **Rules:** BR-17 · **Decisions:** UX-04, OQ-06 · **Status:** Implemented

- **AC-14.1 (simulate):** Given an original offer of $2,000.00 (*Negotiate*), when the user simulates $2,400.00, then the simulated results show net earnings $1,960.00, effective hourly earnings $49.00, target achievement 106.9%, and *Consider accepting*.
- **AC-14.2 (isolation):** Given that simulation, when it is active, then every original input, result, chart, and recommendation is unchanged.
- **AC-14.3 (labels):** Given an active simulation, when results are shown, then simulated values are labeled "Simulated" in text and shown beside, not instead of, the original values.
- **AC-14.4 (reset):** Given an active simulation, when the user selects Reset, then simulated results disappear and the simulator returns to the original offer, or to empty if there was none.
- **AC-14.5 (offer only):** Given the simulator, when it is shown, then only the offer can be changed.
- **AC-14.6 (no original offer):** Given a pricing-only report, when the simulator is shown, then it starts empty. When $2,400.00 is entered, hypothetical results appear without an original-offer comparison, and the report stays pricing-only.
- **AC-14.7 (same logic):** Given any amount, when it is used once as a customer offer and once as a simulated offer with the same inputs, then all results and the recommendation are identical.
- **AC-14.8 (invalid):** Given a simulated offer of 0 or "abc", when it is entered, then an error is shown, no simulated results appear, and original results stay visible.
- **AC-14.9 (same as original):** Given the simulated offer equals the original offer, then no simulation is active.

## US-15 — Export the report as a PDF

As an Established Freelancer, I want to download my report as a PDF, so that I can keep a record of my reasoning.

**Role:** ROLE-02 · **Job:** JTBD-07 · **Requirements:** FR-09 · **Decisions:** UX-05, UX-06, OQ-06, OQ-08 · **Status:** Implemented

- **AC-15.1 (direct download):** Given a report, when the user selects "Export PDF", then a PDF file downloads without the browser print dialog.
- **AC-15.2 (complete):** Given an offer evaluation report, when it is exported, then the PDF contains everything in AC-13.1, with the same values and labels, and the visual identity of the Light theme.
- **AC-15.3 (active simulation):** Given an original offer of $2,000.00 and an active simulation of $2,400.00, when the report is exported, then both result sets appear and the second is clearly labeled "Simulated".
- **AC-15.4 (no active simulation):** Given the simulation is empty, invalid, reset, or equal to the original offer, when the report is exported, then the PDF contains no simulated section.
- **AC-15.5 (pricing-only):** Given a pricing-only report, when it is exported, then the PDF follows AC-08.2 and AC-08.3.
- **AC-15.6 (static content):** Given interactive elements in the report, when it is exported, then inputs appear as their values, and buttons, tooltips, and focus marks do not appear.
- **AC-15.7 (pagination):** Given any report, including one at the input limits, when it is exported, then US Letter pages have no clipped, overlapping, or missing content, and no chart, card, or table row is split across pages.
- **AC-15.8 (any screen):** Given the same report on a 360 px phone and a desktop, when it is exported, then both PDFs use the same readable layout.
- **AC-15.9 (progress):** Given an export is running, when the user looks at the button, then progress is shown and a second export cannot start.
- **AC-15.10 (failure):** Given generation fails, when the error is shown, then the report and simulation are unchanged and the user can try again.
- **AC-15.11 (time):** Given a full report with a simulation on a typical laptop, when it is exported, then the file is ready within 10 seconds.
- **AC-15.12 (theme):** Given the same report, when it is exported once from the Light theme and once from the Dark theme, then both PDFs look the same, in the Light theme, and the screen does not change during export.

## US-16 — Keep financial information private

As a Beginner Freelancer, I want my figures to stay on my device, so that I can be honest about my finances without exposing them.

**Role:** ROLE-01 · **Job:** JTBD-07 · **Requirements:** FR-06, FR-09 · **Status:** Not implemented

- **AC-16.1 (nothing sent):** Given a full journey from home page to PDF, when network traffic is inspected, then no request contains a financial input or result.
- **AC-16.2 (local PDF):** Given the app has loaded, when a PDF is exported, then no request goes to any external service.
- **AC-16.3 (temporary):** Given a session, when browser storage is inspected, then financial data exists only in Session Storage, not in Local Storage, cookies, or the page address. Local Storage contains at most the theme choice.
- **AC-16.4 (informed):** Given the home page, when it is shown, then it says that information is processed on the device and is not sent anywhere.
- **AC-16.5 (no account):** Given a new user, when they use any feature, then no account, payment, or key is requested.

## US-17 — Use RateCraft on any supported device

As a Beginner Freelancer, I want RateCraft to work with my device and the way I use it, so that I can make pricing decisions wherever I am.

**Role:** ROLE-01 · **Job:** JTBD-01, JTBD-04 · **Requirements:** FR-06, FR-07 · **Decisions:** OQ-10 · **Status:** Not implemented

- **AC-17.1 (browsers):** Given the latest two major versions of Chrome, Edge, Firefox, and Safari, when the full journey is completed, then it works and produces the same financial results.
- **AC-17.2 (small screens):** Given a 360 px wide screen, when any page is used, then nothing is cut off and the page does not scroll sideways.
- **AC-17.3 (keyboard):** Given only a keyboard, when the full journey is completed, then every action is reachable, in a logical order, with visible focus.
- **AC-17.4 (accessibility):** Given WCAG 2.2 level AA, when the app is checked in both the Light and Dark themes, then it has no known failures. The PDF is excluded because its text is an image (OQ-08).
- **AC-17.5 (response):** Given a typical laptop, when a valid input changes, then results update within 100 ms.
- **AC-17.6 (formatting):** Given any amount, when it is shown, then it uses US formatting, for example $2,463.15 and −$20.00.

## US-18 — Choose a light or dark appearance

As an Established Freelancer, I want to use RateCraft in a light or dark appearance, so that I can review offers comfortably at any time of day.

**Role:** ROLE-02 · **Job:** JTBD-04, JTBD-06 · **Requirements:** FR-06, FR-07, FR-08 · **Decisions:** OQ-12, OQ-13, OQ-14 · **Status:** Not implemented

Appearance is defined in the [Design System](engineering/design-system/themes-and-pdf.md#themes).

- **AC-18.1 (first visit):** Given no saved choice and a device set to dark, when RateCraft opens, then the Dark theme is used. On a device set to light, the Light theme is used.
- **AC-18.2 (follows the device):** Given System is selected, when the device setting changes, then RateCraft changes without a reload.
- **AC-18.3 (choose):** Given any screen with the theme switch, when the user selects Light, Dark, or System, then it applies immediately to every part of that screen, including charts, dialogs, and messages.
- **AC-18.4 (remembered):** Given Dark was selected, when the browser is closed and RateCraft is opened again, then Dark is used, even if the device is set to light.
- **AC-18.5 (no flash):** Given Dark is in use, when the page loads or refreshes, then the Light theme is never visible first.
- **AC-18.6 (work unchanged):** Given a step with unfinished inputs, or a report with an active simulation, when the theme changes, then all inputs, results, and the simulation stay the same.
- **AC-18.7 (contrast):** Given either theme, when colors are checked, then text has at least 4.5:1 contrast, and field edges, focus rings, and chart shapes have at least 3:1. Disabled controls are exempt.
- **AC-18.8 (storage problems):** Given Local Storage is blocked or contains an unknown value, when RateCraft opens, then System is used, and a new choice works at least until the page is closed.
- **AC-18.9 (kept on discard):** Given Dark was selected, when the user confirms Cancel or Start over, then the theme stays Dark.

## US-19 — See the result at a glance

As an Established Freelancer, I want the most important results first and every chart in the form that suits it, so that I understand an offer before I read the details.

**Role:** ROLE-02 · **Job:** JTBD-04 · **Requirements:** FR-07, FR-09 · **Rules:** BR-07, BR-09, BR-14, BR-16 · **Decisions:** OQ-26, OQ-38 to OQ-40, OQ-43 · **Status:** Implemented

- **AC-19.1 (order):** Given a report with an offer, when it opens, then the summary cards come first and the recommendation second, before charts, breakdowns, simulator, and inputs. The order is the same for the eye, the keyboard, and a screen reader.
- **AC-19.2 (minimum stands out):** Given any report, when the summary cards are shown, then the minimum acceptable offer is the only emphasized card, and the emphasis does not depend on color alone.
- **AC-19.3 (columns):** Given a window of 1280 px, when the report is shown, then charts are in two columns. At 360 px, they are in one column and the page does not scroll sideways.
- **AC-19.4 (actions):** Given any report, when it opens, then "Export PDF", "Edit inputs", and "Start over" are beside the title. "Edit inputs" opens step 1 with all inputs kept, and each group of inputs still has its own edit button.
- **AC-19.5 (price):** Given the reference inputs, when the price chart is shown, then a donut has the parts labor $2,037.20, contingency $203.72, and expense recovery $222.23, and the total $2,463.15 is in its center or directly beside it. A part of $0.00 is not drawn and stays in the legend.
- **AC-19.6 (waterfall):** Given an offer of $2,500.00, when the earnings chart is shown, then it starts with $2,500.00, takes away commission $250.00 and project expenses $200.00, each from where the last step ended, and ends with net project earnings $2,050.00. For an offer of $200.00, the last bar is −$20.00, on the negative side of the zero line.
- **AC-19.7 (gauge):** Given offers of $2,000.00, $2,500.00, and $200.00, when the gauge is shown, then its text is 87.2%, 111.8%, and −1.1%, while the arc is filled to 87.2%, completely, and not at all.
- **AC-19.8 (tooltips):** Given any chart, when the user points at or touches a part of it, then a tooltip shows its name and exact amount. Everything in a tooltip is also available without it.
- **AC-19.9 (PDF):** Given a redesigned report, when it is exported, then the PDF contains the new charts with the same values, and AC-15.2 to AC-15.12 still hold.

## US-20 — Explore offers visually

As an Established Freelancer, I want to move through possible offers and see what changes, so that I find the amount to negotiate for.

**Role:** ROLE-02 · **Job:** JTBD-05, JTBD-06 · **Requirements:** FR-08, FR-09 · **Rules:** BR-10, BR-16, BR-17 · **Decisions:** UX-04, OQ-06, OQ-39 to OQ-42 · **Status:** Not implemented

- **AC-20.1 (range):** Given the reference inputs and an offer of $2,000.00, when the slider is shown, then it goes from $0.01 to $3,700.00 in steps of $10.00.
- **AC-20.2 (slider and field):** Given that slider, when it is moved to $2,400.00, then the field contains that amount and the simulated results are those of AC-14.1. When $2,259.26 is typed, the results are for exactly $2,259.26, and the handle is at the nearest step.
- **AC-20.3 (beyond the range):** Given that slider, when $5,000.00 is typed, then it is evaluated normally, with effective hourly earnings of $107.50, and the handle is at the end.
- **AC-20.4 (keyboard):** Given the slider has focus, when an arrow key is pressed, then the offer changes by one step. Home and End go to the ends, and a screen reader hears the amount in dollars.
- **AC-20.5 (no valid amount):** Given the field is empty or invalid, when the slider is shown, then no simulated result or mark appears, and the handle is at the original offer, or at the start if there is none.
- **AC-20.6 (comparison):** Given an offer of $2,000.00 and a simulation of $2,400.00, when the comparison is shown, then it has an original and a simulated bar for the offer ($2,000.00 and $2,400.00) and for net project earnings ($1,600.00 and $1,960.00), distinguished by text and not only by color.
- **AC-20.7 (line chart):** Given that simulation, when the line chart is shown, then it marks the target of $45.83, the minimum acceptable offer of $2,259.26, the original offer with $40.00, and the simulated offer with $49.00.
- **AC-20.8 (report unchanged):** Given the slider is moving, when the rest of the report is watched, then none of its figures, charts, or its recommendation changes. The simulator follows within 100 ms.
- **AC-20.9 (no original offer):** Given a pricing-only report, when the simulator is empty, then neither chart appears. When $2,400.00 is simulated, the line chart appears without a mark for an original offer, and there is no comparison.
- **AC-20.10 (PDF):** Given an active simulation, when the report is exported, then the PDF contains the line chart and, with an original offer, the comparison, with simulated values labeled "Simulated". With an original offer and no active simulation, it contains the line chart without a simulated mark.
