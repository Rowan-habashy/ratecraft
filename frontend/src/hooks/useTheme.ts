import { useContext } from "react";

import { ThemeContext, type ThemeContextValue } from "@/context/theme-context";

export function useTheme(): ThemeContextValue {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error("useTheme needs a ThemeProvider above it.");
  }

  return theme;
}
