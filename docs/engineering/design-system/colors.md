# Tokens and Colors

[← Design System index](README.md)

## Token rules

1. Components use **semantic tokens only**. Color codes, pixel sizes, and shadows are defined in `frontend/src/styles/` and nowhere else.
2. Token names describe purpose, not appearance: "destructive", not "red".
3. Every color token has a Light and a Dark value. A component never checks which theme is active and never uses theme-specific styles.
4. Use solid color tokens. Do not create colors with transparency, except for the dialog overlay and shadows. This keeps contrast predictable and PDF capture reliable.
5. Tailwind CSS is configured so its classes refer to these tokens. Default Tailwind palette colors and one-off values are not used.

## Color tokens

### Core palette

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Primary | `#0F766E` | `#5EEAD4` | Main action, links, selected state, wordmark |
| Primary Foreground | `#FFFFFF` | `#102A2A` | Text and icons on Primary |
| Background | `#F8F7F2` | `#101918` | Page |
| Surface | `#FFFFFF` | `#1B2927` | Cards, fields, dialogs, menus |
| Foreground | `#102A2A` | `#F1F5F9` | Main text and amounts |
| Muted Foreground | `#5B6B80` | `#94A3B8` | Labels, help text, axes |
| Border | `#E2E8F0` | `#334743` | Decorative separation only |
| Success | `#047857` | `#34D399` | Positive status |
| Warning | `#B45309` | `#FBBF24` | Caution status |
| Destructive | `#C81E1E` | `#F87171` | Errors, negative status, discarding |
| Information | `#1D4ED8` | `#60A5FA` | Notices and simulated results |

Light Muted Foreground and Destructive are slightly darker than first proposed (`#64748B` and `#DC2626`), which did not reach the required contrast everywhere they are used (OQ-11).

### Supporting tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Primary Hover | `#115E59` | `#99F6E4` | Primary button, hover |
| Primary Active | `#134E4A` | `#2DD4BF` | Primary button, pressed |
| Primary Tint | `#E3F2EF` | `#1A3A35` | Selected background, progress track |
| Hover | `#F1F5F3` | `#243532` | Hover and disabled background |
| Input Border | `#7A8A99` | `#6F8A84` | Edges of fields and secondary buttons |
| Focus | `#0F766E` | `#5EEAD4` | Keyboard focus ring |
| Disabled Text | `#94A3B8` | `#64807A` | Disabled labels |
| Success Tint | `#E8F5EF` | `#14382D` | Success message background |
| Warning Tint | `#FDF3E3` | `#3A2F14` | Warning message background |
| Destructive Tint | `#FDECEC` | `#42211F` | Error message background |
| Destructive Foreground | `#FFFFFF` | `#101918` | Text on Destructive: a Destructive button on hover (OQ-28) |
| Information Tint | `#EAF0FE` | `#1A2E4D` | Notice and simulation background |
| Overlay | Black at 50% | Black at 60% | Behind dialogs |

### Chart tokens

Each color belongs to one meaning and keeps it in every chart, even when other parts are absent.

| Token | Light | Dark | Meaning |
| --- | --- | --- | --- |
| Chart Labor | `#0D9488` | `#1FA899` | Labor charge |
| Chart Contingency | `#7C3AED` | `#8E77E0` | Contingency |
| Chart Expenses | `#D97706` | `#CC7A29` | Project expenses and their recovery |
| Chart Commission | `#DB2777` | `#DB5C93` | Platform commission |
| Chart Net | `#2563EB` | `#3D8BD4` | Net project earnings |

Chart colors are for shapes only, never text. Other charts reuse Primary and Muted Foreground.

### shadcn/ui mapping

shadcn/ui expects its own token names. They point to RateCraft tokens, so its default appearance is fully replaced.

| shadcn/ui name | RateCraft token |
| --- | --- |
| `background`, `foreground` | Background, Foreground |
| `card`, `popover` and their foregrounds | Surface, Foreground |
| `primary`, `primary-foreground` | Primary, Primary Foreground |
| `secondary`, `secondary-foreground` | Surface, Foreground |
| `muted`, `muted-foreground` | Hover, Muted Foreground |
| `accent`, `accent-foreground` | Hover, Foreground |
| `destructive`, `destructive-foreground` | Destructive, Destructive Foreground |
| `border`, `input`, `ring` | Border, Input Border, Focus |
| `chart-1` to `chart-5` | Labor, Contingency, Expenses, Commission, Net |

When a shadcn/ui component is added, its theme-specific styles, transparent colors, and default sizes are replaced with tokens before use.

## Verified contrast

Calculated with the WCAG formula. Text needs 4.5:1. Field edges, focus rings, and chart shapes need 3:1. Each row shows the **lowest** result.

| Combination | Required | Light | Dark |
| --- | --- | --- | --- |
| Foreground on Background, Surface, Hover, Primary Tint | 4.5 | 13.13 | 11.27 |
| Muted Foreground on the same four | 4.5 | 4.72 | 4.82 |
| Primary on the same four | 4.5 | 4.75 | 8.35 |
| Primary Foreground on Primary, Primary Hover, Primary Active | 4.5 | 5.47 | 8.14 |
| Success on Background, Surface, Hover, Success Tint | 4.5 | 4.89 | 6.69 |
| Warning on Background, Surface, Hover, Warning Tint | 4.5 | 4.57 | 7.72 |
| Destructive on Background, Surface, Hover, Destructive Tint | 4.5 | 5.02 | 4.66 |
| Destructive Foreground on Destructive | 4.5 | 5.73 | 6.46 |
| Information on Background, Surface, Hover, Information Tint | 4.5 | 5.87 | 5.07 |
| Foreground on any status tint | 4.5 | 13.26 | 11.74 |
| Input Border on Background, Surface, Hover | 3.0 | 3.22 | 3.46 |
| Focus on Background, Surface, Hover | 3.0 | 4.98 | 8.71 |
| Chart colors on Surface | 3.0 | 3.19 | 4.19 |

- **Border** does not reach 3:1, so it may only separate content, never be the only edge of something interactive. Use Input Border there.
- **Disabled Text** does not reach 4.5:1. WCAG exempts disabled controls, so it is never used for information the user needs.
- Muted text on a status tint has not been verified; use Foreground there.
- The chart colors also passed simulated red-green color blindness checks for neighboring parts. Project Expenses and Commission are harder to separate for people with blue-yellow color blindness, so labels are required.
- Changing any color requires repeating these checks in both themes.
