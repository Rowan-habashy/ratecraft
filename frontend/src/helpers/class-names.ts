import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge knows only Tailwind's own names. Without this list it takes "text-label" for a color
// and removes it when a text color follows. The names are defined in styles/tokens.css.
const mergeClassNames = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display",
        "page-title",
        "key-amount",
        "section-title",
        "card-title",
        "body",
        "label",
        "small",
        "caption",
      ],
      spacing: [
        "control",
        "icon-small",
        "icon",
        "icon-status",
        "round-chart",
        "legend",
        "line-chart",
        "page-edge",
        "card",
        "section",
      ],
      container: ["content", "report", "form", "text"],
      radius: ["control", "card"],
      shadow: ["card", "raised"],
    },
  },
});

/** Joins class names. When two of them set the same property, the later one wins. */
export function cn(...classNames: ClassValue[]): string {
  return mergeClassNames(clsx(classNames));
}
