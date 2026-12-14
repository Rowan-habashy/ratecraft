# Charts

[← Design System index](README.md)

| Data | Form (OQ-39) | Colors |
| --- | --- | --- |
| Price composition | Donut, with the total as text | Labor, Contingency, Expenses |
| Price and offer comparison | Horizontal bars from zero | Offer in Primary; price and minimum in Muted Foreground |
| Offer to net earnings | Waterfall with horizontal steps | Offer in Primary; Commission, Expenses, Net |
| Target achievement | Gauge, a half circle | Primary on Primary Tint |
| Hourly earnings by offer | Line | Line in Muted Foreground; target as a dashed line; original offer in Primary; simulated offer in Information |
| Original and simulated | Paired horizontal bars from zero | Original in Primary; simulated in Information |

## Shapes

- Bars are at most 24 px thick, with 4 px rounding at the data end only. Touching parts have a 2 px Surface gap.
- A waterfall starts at zero. Each step begins where the last one ended, joined by a thin line in Input Border. The last bar starts at zero again.
- Lines are 2 px thick, and marks at least 8 px wide.
- In the line chart, the target is a horizontal dashed line and the minimum acceptable offer a vertical dotted one, both in Foreground. The original offer is a circle, and the simulated offer a diamond.
- A simulated bar has Information Tint inside a dashed Information edge, like the area with the simulated results.
- Use one scale per chart, with thin solid grid lines in Border. Bars always start at zero. No 3D, gradients, or second axis.
- The parts of a donut also have a 2 px gap. The larger neighbor makes room for it, so that a small part stays visible.
- A donut is only for parts that add up to a whole and cannot be negative.

## Text

- Every bar has its name and value on a line directly above it, at every width (OQ-36). Text is never placed inside a colored shape, because some chart colors do not give enough contrast for it.
- A donut has a legend with names and amounts, in the order of the parts. If the total does not fit in its center, it is directly beside the donut.
- The marks of a line chart are explained by a legend with their names and amounts. Simulated ones include the word "Simulated".
- All text uses Foreground or Muted Foreground. Axes may shorten large values, such as `$40B`; labels, tooltips, and tables never do.
- Every chart has a title, a short text summary for screen readers, and a table or list with the same values.

## Tooltips

Tooltips show the name and exact amount of the part under the pointer or finger (OQ-40). They are a convenience: every named value is also visible or in a table without them. On the line, they show the hourly earnings for other offers too, which the simulator gives for any amount. The drawing itself is not a stop for the Tab key.

## Simulated values

Only the simulator's own charts contain simulated values (OQ-41). Original and simulated always differ in text and shape, such as a dashed edge, and not only in color.
