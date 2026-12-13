import { vi } from "vitest";

/** Replaces the device theme, which the test environment does not have. */
export function stubDeviceTheme(initialTheme: "light" | "dark") {
  let theme = initialTheme;
  const listeners = new Set<() => void>();

  vi.stubGlobal("matchMedia", (query: string) => ({
    media: query,
    get matches() {
      return query === "(prefers-color-scheme: dark)" && theme === "dark";
    },
    addEventListener: (_type: string, listener: () => void) =>
      listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) =>
      listeners.delete(listener),
  }));

  return {
    change(newTheme: "light" | "dark") {
      theme = newTheme;
      listeners.forEach((listener) => listener());
    },
    countListeners: () => listeners.size,
  };
}
