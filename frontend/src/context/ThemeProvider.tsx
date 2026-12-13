import { type ReactNode, useEffect, useMemo, useState } from "react";

import { THEME_STORAGE_KEY } from "@/constants/storage-keys";
import { ThemeContext } from "@/context/theme-context";
import {
  readStoredText,
  removeStoredText,
  writeStoredText,
} from "@/helpers/browser-storage";
import type { ThemeChoice } from "@/types/theme";

// The script in index.html applies the same rules before the first paint. Change both together.
function readThemeChoice(): ThemeChoice {
  const stored = readStoredText("local", THEME_STORAGE_KEY);

  if (stored.status !== "found") {
    return "system";
  }

  return stored.text === "light" || stored.text === "dark"
    ? stored.text
    : "system";
}

// If storage is blocked, the choice still applies until the page is closed (AC-18.8), so a failure
// needs no message. System is the same as no saved choice.
function saveThemeChoice(choice: ThemeChoice): void {
  if (choice === "system") {
    removeStoredText("local", THEME_STORAGE_KEY);
  } else {
    writeStoredText("local", THEME_STORAGE_KEY, choice);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState(readThemeChoice);

  useEffect(() => {
    const page = document.documentElement;

    if (choice !== "system") {
      page.dataset.theme = choice;
      return;
    }

    const darkDevice = window.matchMedia("(prefers-color-scheme: dark)");
    const followDevice = () => {
      page.dataset.theme = darkDevice.matches ? "dark" : "light";
    };

    followDevice();
    darkDevice.addEventListener("change", followDevice);
    return () => darkDevice.removeEventListener("change", followDevice);
  }, [choice]);

  const theme = useMemo(
    () => ({
      choice,
      selectTheme: (newChoice: ThemeChoice) => {
        setChoice(newChoice);
        saveThemeChoice(newChoice);
      },
    }),
    [choice],
  );

  return <ThemeContext value={theme}>{children}</ThemeContext>;
}
