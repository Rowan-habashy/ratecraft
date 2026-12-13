import { Monitor, Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/useTheme";

const THEME_OPTIONS = [
  { choice: "system", label: "System", Icon: Monitor },
  { choice: "light", label: "Light", Icon: Sun },
  { choice: "dark", label: "Dark", Icon: Moon },
] as const;

/**
 * Uses the browser's own radio buttons. The Radix version moves the focus without selecting the option
 * when an arrow key is pressed only briefly.
 */
export function ThemeSwitch() {
  const { choice, selectTheme } = useTheme();

  return (
    <fieldset className="flex flex-wrap gap-1">
      <legend className="sr-only">Theme</legend>
      {THEME_OPTIONS.map((option) => (
        <label
          key={option.choice}
          className="relative inline-flex min-h-control cursor-pointer items-center gap-2 rounded-control px-3 text-label outline-offset-2 outline-focus hover:bg-hover has-checked:bg-primary-tint has-checked:font-semibold has-checked:text-primary has-focus-visible:outline-2"
        >
          <input
            type="radio"
            name="theme"
            className="sr-only"
            checked={choice === option.choice}
            onChange={() => selectTheme(option.choice)}
          />
          <option.Icon aria-hidden="true" className="size-icon shrink-0" />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
