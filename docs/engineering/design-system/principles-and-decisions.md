# Design Principles and Decisions

[← Design System index](README.md)

## Principles

| Principle | Meaning in practice |
| --- | --- |
| **Clarity first** | The most important number on a screen is the most prominent. Every amount has a label |
| **Calm and professional** | Neutral surfaces, one brand color, thin borders, plenty of space |
| **Honest** | Estimates, simulated results, and real offers never look alike. Missing results are absent, not zero |
| **Accessible by default** | WCAG 2.2 AA in both themes. Meaning never depends on color alone |
| **Consistent through tokens** | Values come from tokens. A change is made once and applies everywhere |
| **Small** | Use an existing component or variant before adding one |

**Brand.** RateCraft is represented by a text wordmark: "RateCraft" in semibold Inter using the Primary color. It appears in the header and the PDF. There is no logo or icon (OQ-18). The voice is plain, specific, and supportive: "This offer is $259.26 below your minimum", not "Bad offer!".

## Decisions and trade-offs

| Decision | Reason | Trade-off |
| --- | --- | --- |
| Two palette colors darkened (OQ-11) | Meets contrast rules on every surface | Slight difference from the first proposal |
| System theme by default (OQ-12) | Respects the user's device | Three options instead of a simple switch |
| Theme in Local Storage (OQ-13) | Remembered between visits | One value remains on the device; privacy wording was updated |
| PDF always Light (OQ-14) | Consistent and printable; one version to check | Differs from a Dark screen |
| Five chart colors (OQ-15) | Parts are easy to tell apart | More color than a single-hue chart |
| Inter file in `assets/` (OQ-16) | No new dependency or external request | Updated by hand |
| Borders with light shadows (OQ-17) | Works in both themes and in the PDF | Less sense of depth |
| Different chart forms for different questions (OQ-39) | Each chart answers its question at a glance | More forms to build and check than bars alone |
| Text wordmark (OQ-18) | Sharp everywhere, no logo to maintain | Less distinctive |
| Tokens only, no theme-specific styles | Both themes stay correct automatically | shadcn/ui components need adjusting when added |

OQ-11 to OQ-18, OQ-28, and OQ-33 were approved by the product owner on 2026-12-13, and OQ-34, OQ-36, and OQ-37 to OQ-43 on 2026-12-14. OQ-40 replaced OQ-37.
