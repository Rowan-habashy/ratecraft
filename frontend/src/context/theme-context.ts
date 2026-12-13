import { createContext } from "react";

import type { ThemeChoice } from "@/types/theme";

export interface ThemeContextValue {
  choice: ThemeChoice;
  selectTheme: (choice: ThemeChoice) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
