import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

import { stubDeviceTheme } from "./device-theme";

/** The test environment has no layout, so a size never changes. */
class UnchangingSize {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  // Charts and the slider measure themselves with it.
  vi.stubGlobal("ResizeObserver", UnchangingSize);
  stubDeviceTheme("light");
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  sessionStorage.clear();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});
