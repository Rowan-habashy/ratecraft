# Charts

[← Design System index](README.md)

| Data | Form | Colors |
| --- | --- | --- |
| Price composition | Horizontal stacked bar | Labor, Contingency, Expenses |
| Price and offer comparison | Horizontal bars from zero | Offer in Primary; price and minimum in Muted Foreground |
| Earnings breakdown | Bars around a zero line | Commission, Expenses, Net |
| Target achievement | Meter | Primary |

- Bars are at most 24 px thick, with 4 px rounding at the data end only and a 2 px Surface gap between touching parts.
- Every bar is named and shows its value beside it. Text is never placed inside a colored bar, because some chart colors do not give enough contrast for it.
- Stacked charts have a legend in the same order as the parts. All text uses Foreground or Muted Foreground.
- Use one scale per chart, starting at zero, with thin solid grid lines in Border. No 3D, gradients, pie charts, or second axis.
- Axes may shorten large values, such as `$40B`; labels and tables never do.
- Every chart has a title, a short text summary for screen readers, and a table with the same values.
- Tooltips repeat visible values and also appear on keyboard focus.
