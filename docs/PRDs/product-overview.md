# Product Overview

[← PRD index](README.md)

## Overview and objectives

RateCraft is a browser-based calculator that helps freelancers in any profession set a sustainable hourly rate, price projects, evaluate customer offers, and negotiate from a known minimum. It runs entirely on the user's device.

| Objective | How it is judged |
| --- | --- |
| Give every freelancer a defensible minimum rate and price | All FR-01, FR-02, and FR-05 acceptance criteria pass |
| Make the real value of an offer clear | Every recommendation shows its reasons and the gap to the threshold |
| Never mislead | All invariants in [Invariants](financial-rules.md#invariants) hold |
| Keep finances private | No financial value leaves the device |

## Scope

**In the MVP:** home page, three-step wizard, financial report, negotiation simulator, PDF export, recovery of the current session, Light and Dark themes.

**Out of scope:** accounts, backend, database, external APIs, runtime AI; taxes; currencies other than USD; market-based prices; duration predictions; customer management, quotations, invoices, or payments; saved project history; different commissions per project; commission that varies within one project.

## Constraints

- USD only; all results before taxes.
- Commission is a single percentage of the full amount the customer pays. Fixed or tiered fees are not modeled.
- The customer pays the full offer, and the freelancer pays all project expenses from it.
- Frontend only: no backend, database, authentication, external API, or runtime AI.
- Session Storage is used for temporary recovery only. Local Storage holds only the theme choice.
