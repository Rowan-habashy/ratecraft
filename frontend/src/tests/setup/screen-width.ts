import { vi } from "vitest";

/** The test environment has no layout, so it answers the width question of useIsWideScreen directly. */
export function stubWideScreen(isWide: boolean) {
  const matchDevice = window.matchMedia.bind(window);

  vi.stubGlobal("matchMedia", (query: string) =>
    query.includes("width")
      ? {
          matches: isWide,
          addEventListener: () => undefined,
          removeEventListener: () => undefined,
        }
      : matchDevice(query),
  );
}
