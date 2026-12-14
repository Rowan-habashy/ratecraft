# Components and Patterns

[← Design System index](README.md)

## Components

Built with shadcn/ui and customized with tokens.

| Component | Variants | Rules |
| --- | --- | --- |
| **Button** | Primary, Secondary, Quiet, Destructive | One Primary per view. Labels are verbs: "Export PDF". Icon-only buttons need an accessible name |
| **Text field** | Standard, with unit | Visible label above, unit such as `$`, `%`, or `hours` beside the value, help below. Optional fields say "(optional)". Never use a placeholder as a label |
| **Card** | Standard, Key amount, Emphasized key amount | Surface, Border, Radius Card. Key amount shows label, value, and short explanation. The emphasized one has a Primary Tint background and a 2 px Primary edge; only one per view (OQ-38) |
| **Message** | Information, Success, Warning, Error | Status tint, status icon, title, and text in Foreground. Appears in place, near its cause |
| **Badge** | Neutral, Success, Warning, Error, Information | Always contains text |
| **Step progress** | — | Step number and name, with current and completed states shown by icon and text |
| **Table** | Breakdown, Comparison | Numbers align right. Totals are semibold with a line above |
| **Dialog** | Confirmation | Says what will be lost. The safe action is focused first |
| **Tooltip** | — | Extra explanation, or the name and amount of a chart part (OQ-40). Never required information. Surface, Border, Radius Control, Shadow Raised |
| **Gauge** | — | Target achievement: half circle, Primary on Primary Tint, with the true percentage as text. Replaces the meter (OQ-39) |
| **Slider** | — | For trying amounts, always beside a text field with the same value. Track in Input Border, filled part and handle in Primary, at least 44 px high to touch. Arrow keys move one step, and its value is read as an amount |
| **Theme switch** | — | System, Light, Dark, with icon and text; see [Themes](themes-and-pdf.md#themes) |

There are no pop-up notifications that disappear by themselves: they are easy to miss and would need another dependency.

### Interaction states

| State | Appearance |
| --- | --- |
| Default | As defined by the variant |
| Hover | Primary: Primary Hover. Secondary and Quiet: Hover. Destructive: filled with Destructive, with Destructive Foreground text |
| Pressed | Primary: Primary Active. Others keep their hover appearance |
| Keyboard focus | 2 px Focus ring with a 2 px gap, on every interactive element, never removed |
| Disabled | Hover background, Disabled Text, no pointer effect |
| Busy | Same size, spinner, and a label such as "Creating PDF…". Further clicks have no effect |
| Invalid field | Destructive edge, error icon, and message below the field |
| Selected | Primary Tint background, Primary text, and a check icon or semibold text |

Default button styles: **Primary** is filled with Primary. **Secondary** is Surface with Input Border. **Quiet** has no edge. **Destructive** is Destructive text and edge on Destructive Tint.

"Continue" stays enabled when a step has errors. Selecting it shows what needs correcting.

## Patterns

| Pattern | Rule |
| --- | --- |
| **Wizard screen** | Fills the window without the application header. A close button (X) at the top right is the Cancel action. Progress and content stay in one centered column (OQ-33) |
| **Form step** | Title, short purpose, fields, live result, then actions. Back on the left, main action on the right; stacked on small screens. In a step opened from the report, "Update report" is the main action (OQ-34) |
| **Amount with meaning** | Label, amount, then one line explaining what it includes |
| **Recommendation** | Card with the tint and edge of its status. Icon, title, reason with the exact gap, then the note that the freelancer decides |
| **Original and simulated** | Original stays in standard cards. Simulated uses Information Tint, a dashed Information edge, and a "Simulated" badge in text |
| **Estimate, offer, minimum** | Always use these same names and order: estimated project price, customer offer, minimum acceptable offer |
| **Confirm before loss** | Any action that discards input uses the confirmation dialog |

### Status meanings

| Meaning | Token | Icon |
| --- | --- | --- |
| Consider accepting | Success | Circle with check |
| Negotiate | Warning | Handshake |
| Consider rejecting | Destructive | Circle with cross |
| Rate or price warning | Warning | Triangle with exclamation mark |
| Error | Destructive | Circle with exclamation mark |
| Notice or simulated | Information | Circle with "i"; flask for simulated |

Success and Primary are similar greens, and Negotiate shares its color with warnings. Icon and text are therefore always required.

## Feedback states

| State | Pattern |
| --- | --- |
| **Waiting for input** | Where a result will appear, say what is missing: "Enter billable hours to see your rate". Never show `$0.00` |
| **No offer** | Report says that no offer was provided and links to adding one. No empty charts |
| **Empty simulator** | Field with a short explanation, no results |
| **Loading** | Only PDF creation needs it: busy button and a status announced to screen readers. No loading screens elsewhere, because calculations are immediate |
| **Field error** | What is wrong and what is allowed: "Enter hours between 1 and 744" |
| **General error** | Error message in place, what is safe, and what to do next: "The PDF could not be created. Your report is unchanged. Try again." |
| **Notice** | Information message, such as a session that could not be restored. Stays until dismissed |
| **Success** | Quiet and specific: "PDF downloaded". Results speak for themselves otherwise |

## Icons

- Use Lucide React only, with its standard 2 px line. One icon keeps one meaning everywhere.
- Icons use the color of the text beside them, or their status token.
- Decorative icons are hidden from screen readers. Icons that carry meaning have text.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| Fast | 150 ms, ease-out | Hover, focus, small changes |
| Standard | 200 ms, ease-out | Dialogs, step changes, gauge |

- Motion explains a change; it never decorates or delays. Amounts change instantly and do not count up.
- Changing the theme is instant.
- If the device asks for reduced motion, movement is removed and only instant changes remain.
- Charts may grow in once on screen. They never animate in the PDF version.
