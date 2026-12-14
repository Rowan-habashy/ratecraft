# Typography, Layout, and Responsive Design

[← Design System index](README.md)

## Typography

**Inter**, as one variable font file in `frontend/src/assets/` (open font license), with system sans-serif as fallback. It loads from the application itself, never from an external service.

| Token | Size / line height | Weight | Use |
| --- | --- | --- | --- |
| Display | 36 / 40 px | 700 | Home page headline (30 / 36 below 640 px) |
| Page title | 30 / 36 px | 600 | One per page (24 / 32 below 640 px) |
| Key amount | 30 / 36 px | 600 | Main figure in a summary card (24 / 32 below 640 px) |
| Section title | 20 / 28 px | 600 | Report and wizard sections |
| Card title | 16 / 24 px | 600 | Cards and dialogs |
| Body | 16 / 24 px | 400 | Text and field values |
| Label | 14 / 20 px | 500 | Field labels, buttons, table headings |
| Small | 14 / 20 px | 400 | Help text, errors, table cells |
| Caption | 12 / 16 px | 400 | Chart axes and footnotes only |

Sizes are implemented in relative units so browser text settings work. Field text stays at 16 px, which also prevents iPhones from zooming in on focus. Text lines are at most about 70 characters.

### Financial numbers

| Rule | Example |
| --- | --- |
| Tabular numbers for all amounts, hours, and percentages | Digits align in columns |
| US format, two decimals, dollar sign first | `$2,463.15` |
| True minus sign before the dollar sign | `−$20.00` |
| Percentages with one decimal for target achievement | `111.8%` |
| Hours with up to two decimals and a unit | `12.25 hours` |
| Align right in tables | — |
| Never abbreviate or shorten, except on chart axes | `$80,002,000,000.00` |
| Never break a number across lines; use the next smaller text token if it does not fit | — |

A negative amount is recognized by its sign and label. Color may support it but never replaces them. Rounding and special cases follow the [PRD](../../PRDs/financial-rules.md#business-rules-and-formulas).

## Space, size, and layout

**Spacing** uses a 4 px scale: 4, 8, 12, 16, 24, 32, 48, 64.

| Use | Value |
| --- | --- |
| Icon to text; label to field | 8 |
| Field to help or error text | 4 |
| Between fields | 24 |
| Inside cards | 24 (16 below 640 px) |
| Between cards | 24 (16 below 640 px) |
| Between page sections | 48 (32 below 640 px) |

| Element | Size |
| --- | --- |
| Buttons, fields, and menu items | At least 44 px high |
| Icon-only buttons | 44 × 44 px |
| Icons | 16 px beside small text, 20 px in controls, 24 px for status |
| Page content | Up to 1120 px wide, centered |
| Donut and gauge | 192 px wide. They grow with the text size, up to the width of their card |
| Line chart | 240 px high, and as wide as its card. It grows with the text size |
| Report, and the header above it | Up to 1280 px wide, centered (OQ-38) |
| Wizard and form content | Up to 640 px wide |
| Page edge | 16 px, 24 px from 640 px, 32 px from 1024 px |

| Shape token | Value | Use |
| --- | --- | --- |
| Radius Control | 8 px | Buttons, fields, messages |
| Radius Card | 12 px | Cards and dialogs |
| Radius Full | Fully round | Badges, progress bars |
| Shadow Card | 0, 1 px, 2 px blur; black at 5% | Cards, Light theme only |
| Shadow Raised | 0, 8 px, 24 px blur; black at 12% Light, 40% Dark | Menus, dialogs, and tooltips |

Borders, not shadows, separate content. In the Dark theme, cards have no shadow and are distinguished by Surface and Border.

## Responsive design

Design starts at 360 px and adds space as it becomes available. Breakpoints are Tailwind's defaults.

| Width | Layout |
| --- | --- |
| 360 to 639 px | One column. Actions are full width, main action first |
| 640 to 1023 px | Two columns for summary cards; forms stay in one column |
| 1024 px and wider | Up to four summary cards; charts in two columns; comparisons side by side |

- Pages never scroll sideways. A wide table becomes a list of labeled rows on small screens.
- Nothing is hidden on small screens; it is rearranged.
- Layouts must also work at 200% text size and at 400% browser zoom.
- Nothing depends on hover, because touch devices do not have it.
