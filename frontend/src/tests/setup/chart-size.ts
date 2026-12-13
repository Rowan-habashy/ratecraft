import { vi } from "vitest";

/** The test environment has no layout, so charts have no size and draw nothing. This gives them one. */
export function stubChartSize(width: number, height: number) {
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(width);
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(height);
  // The chart library measures only when this exists. The size never changes here.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
}
