import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";

import indexHtml from "../../../index.html?raw";

import { THEME_STORAGE_KEY } from "@/constants/storage-keys";
import { stubDeviceTheme } from "@/tests/setup/device-theme";
import { renderApp } from "@/tests/setup/render-app";

const page = document.documentElement;

function getOption(name: "System" | "Light" | "Dark") {
  return screen.getByRole("radio", { name });
}

function blockStorage() {
  const blocked = () => {
    throw new DOMException("Blocked", "SecurityError");
  };
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
  vi.spyOn(Storage.prototype, "removeItem").mockImplementation(blocked);
}

describe("theme choice", () => {
  test.each(["light", "dark"] as const)(
    "AC-18.1: without a saved choice, a %s device gets that theme",
    (deviceTheme) => {
      stubDeviceTheme(deviceTheme);
      renderApp();

      expect(page).toHaveAttribute("data-theme", deviceTheme);
      expect(getOption("System")).toBeChecked();
    },
  );

  test("AC-18.2: System follows a change of the device", () => {
    const device = stubDeviceTheme("light");
    renderApp();

    act(() => device.change("dark"));

    expect(page).toHaveAttribute("data-theme", "dark");
  });

  test("AC-18.3: choosing a theme applies it at once and overrides the device", async () => {
    const device = stubDeviceTheme("light");
    renderApp();

    await userEvent.click(getOption("Dark"));
    expect(page).toHaveAttribute("data-theme", "dark");
    expect(getOption("Dark")).toBeChecked();

    await userEvent.click(getOption("Light"));
    act(() => device.change("dark"));
    expect(page).toHaveAttribute("data-theme", "light");
  });

  test("AC-18.3: choosing System again follows the device", async () => {
    const device = stubDeviceTheme("light");
    renderApp();

    await userEvent.click(getOption("Dark"));
    await userEvent.click(getOption("System"));
    expect(page).toHaveAttribute("data-theme", "light");

    act(() => device.change("dark"));
    expect(page).toHaveAttribute("data-theme", "dark");
  });

  test("AC-18.4: a saved choice is used when the application opens again", async () => {
    const { unmount } = renderApp();
    await userEvent.click(getOption("Dark"));
    unmount();
    delete page.dataset.theme;

    renderApp();

    expect(page).toHaveAttribute("data-theme", "dark");
    expect(getOption("Dark")).toBeChecked();
  });

  test("AC-18.8: an unknown saved value means System", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "purple");
    stubDeviceTheme("dark");
    renderApp();

    expect(getOption("System")).toBeChecked();
    expect(page).toHaveAttribute("data-theme", "dark");
  });

  test("AC-18.8: with blocked storage, System is used and a new choice still works", async () => {
    blockStorage();
    stubDeviceTheme("dark");
    renderApp();
    expect(getOption("System")).toBeChecked();

    await userEvent.click(getOption("Light"));

    expect(page).toHaveAttribute("data-theme", "light");
    expect(getOption("Light")).toBeChecked();
  });

  test("T003 criterion 5: only the theme choice is stored, and System stores nothing", async () => {
    renderApp();
    expect(localStorage).toHaveLength(0);

    await userEvent.click(getOption("Dark"));
    expect({ ...localStorage }).toEqual({ [THEME_STORAGE_KEY]: "dark" });

    await userEvent.click(getOption("System"));
    expect(localStorage).toHaveLength(0);
    expect(sessionStorage).toHaveLength(0);
  });

  test("stops listening to the device when it is no longer followed", async () => {
    const device = stubDeviceTheme("light");
    const { unmount } = renderApp();
    expect(device.countListeners()).toBe(1);

    await userEvent.click(getOption("Dark"));
    expect(device.countListeners()).toBe(0);

    await userEvent.click(getOption("System"));
    unmount();
    expect(device.countListeners()).toBe(0);
  });
});

describe("theme switch", () => {
  test("T003 criterion 8: is one group that works with the keyboard", async () => {
    renderApp();
    expect(screen.getByRole("group", { name: "Theme" })).toBeVisible();

    await userEvent.tab();
    expect(getOption("System")).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    expect(getOption("Light")).toHaveFocus();
    expect(getOption("Light")).toBeChecked();
    expect(page).toHaveAttribute("data-theme", "light");

    await userEvent.keyboard("{ArrowRight}");
    expect(getOption("Dark")).toBeChecked();
    expect(getOption("Light")).not.toBeChecked();
  });

  test("choosing the selected option again keeps it selected", async () => {
    renderApp();

    await userEvent.click(getOption("Dark"));
    await userEvent.click(getOption("Dark"));

    expect(getOption("Dark")).toBeChecked();
  });
});

describe("first-paint script", () => {
  let runCount = 0;

  // Runs the real script from index.html as a module, before React exists.
  async function runFirstPaintScript() {
    const script = new DOMParser()
      .parseFromString(indexHtml, "text/html")
      .querySelector("head script:not([src])")?.textContent;
    expect(script).toBeTruthy();

    // A module runs only once, so each run needs an address of its own.
    runCount += 1;
    const source = encodeURIComponent(`${script}\n// Run ${runCount}`);
    await import(/* @vite-ignore */ `data:text/javascript,${source}`);
  }

  test.each([
    { saved: "dark", device: "light", expected: "dark" },
    { saved: "light", device: "dark", expected: "light" },
    { saved: null, device: "dark", expected: "dark" },
    { saved: null, device: "light", expected: "light" },
    { saved: "purple", device: "dark", expected: "dark" },
  ] as const)(
    "AC-18.5: saved $saved on a $device device gives $expected, like the application",
    async ({ saved, device, expected }) => {
      stubDeviceTheme(device);
      if (saved) {
        localStorage.setItem(THEME_STORAGE_KEY, saved);
      }

      await runFirstPaintScript();
      expect(page).toHaveAttribute("data-theme", expected);

      renderApp();
      expect(page).toHaveAttribute("data-theme", expected);
    },
  );

  test("AC-18.8: follows the device when storage is blocked", async () => {
    blockStorage();
    stubDeviceTheme("dark");

    await runFirstPaintScript();

    expect(page).toHaveAttribute("data-theme", "dark");
  });
});
