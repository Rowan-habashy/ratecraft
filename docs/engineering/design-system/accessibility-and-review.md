# Accessibility and Review Checklist

[← Design System index](README.md)

## Accessibility and keyboard

The standard is **WCAG 2.2 AA in both themes**.

| Topic | Rule |
| --- | --- |
| Structure | One page title, ordered headings, and landmarks for header and main content |
| Keyboard | Everything works by keyboard, in visual order. Enter continues a step; Escape closes a dialog |
| Focus | Always visible. Dialogs hold focus and return it on close. A new screen moves focus to its title; failed validation moves it to the first invalid field |
| Forms | Labels, help, units, and errors are linked to their fields |
| Updates | Changed results are announced politely after typing pauses, not on every key |
| Theme switch | Works as one labeled group and announces the selected option |
| Color | Never the only sign of meaning |
| High-contrast modes | Borders, focus, and text remain visible when the device replaces colors |

## Review checklist

Every interface change must meet all of these:

- [ ] Uses only tokens: no color codes, one-off sizes, or default Tailwind colors
- [ ] Uses an existing component and variant, or this document was extended with approval
- [ ] Checked in Light and Dark
- [ ] Works at 360 px, with keyboard only, and at 200% text size
- [ ] Has all needed states: hover, focus, disabled, error, empty
- [ ] Amounts follow the number rules
- [ ] No meaning depends on color alone
- [ ] If it appears in the report, it is correct in the PDF
