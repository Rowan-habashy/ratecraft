import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { createPdf } from "@/helpers/pdf";
import { stubChartSize } from "@/tests/setup/chart-size";
import { stubDeviceTheme } from "@/tests/setup/device-theme";
import { createDrafts } from "@/tests/setup/input-drafts";
import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";
import type { InputDrafts } from "@/types/inputs";

// The test environment cannot draw or download. Everything before and after that is real.
vi.mock("@/helpers/pdf", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/helpers/pdf")>()),
  createPdf: vi.fn(),
}));

type Pdf = Awaited<ReturnType<typeof createPdf>>;

const save = vi.fn();
const pdf = { save } as unknown as Pdf;

/** What was on the page when the PDF was created, because it is removed afterwards. */
let exported: HTMLElement;
let blocks: string[];
let finish: () => void;
let fail: () => void;

beforeEach(() => {
  save.mockReset();
  vi.mocked(createPdf).mockReset();
  vi.mocked(createPdf).mockImplementation((elements) => {
    exported = elements[0]?.parentElement?.cloneNode(true) as HTMLElement;
    blocks = elements.map((element) => element.textContent);

    return new Promise((resolve, reject) => {
      finish = () => resolve(pdf);
      fail = () => reject(new Error("The canvas is too large."));
    });
  });
});

function openReport(
  inputs: Partial<InputDrafts> = {},
  simulatedOffer?: string,
) {
  storeSession({ inputs: createDrafts(inputs), simulatedOffer });
  return { ...renderApp(), user: userEvent.setup() };
}

function getExportButton() {
  return screen.getByRole("button", { name: /Export PDF|Creating PDF…/ });
}

/** Ends the export and waits until the page shows it. */
function settle(end: () => void) {
  return act(() => {
    end();
    return Promise.resolve();
  });
}

async function exportReport(...report: Parameters<typeof openReport>) {
  const { user } = openReport(...report);
  await user.click(getExportButton());
  await settle(() => finish());
}

/** The title of every section and chart, in their order. */
function getTitles() {
  return [...exported.querySelectorAll("h1, h2, h3")].map(
    (title) => title.textContent,
  );
}

const INPUT_TITLES = [
  "Your inputs",
  "Goals and rate",
  "Project and price",
  "Customer offer",
];

/** Everything before the simulation and the inputs. */
const RESULT_TITLES = [
  "Your report",
  "Summary",
  "Recommendation",
  "Negotiate",
  "Project price",
  "What the price is made of",
  "Price, offer, and minimum",
  "How the amounts compare",
  "Earnings from this offer",
  "Where the offer goes",
  "Target achievement",
  "Hourly rate",
];

/** The line of offers belongs to the simulator, but has no simulated values yet. */
const ORIGINAL_TITLES = [
  ...RESULT_TITLES,
  "Negotiation simulator",
  "Hourly earnings by offer",
  ...INPUT_TITLES,
];

describe("the file", () => {
  test("AC-15.1: downloads directly and is named after the local day", async () => {
    vi.useFakeTimers({
      now: new Date(2026, 0, 5, 23, 59),
      toFake: ["Date"],
    });
    const print = vi.spyOn(window, "print").mockReturnValue();

    await exportReport();
    vi.useRealTimers();

    expect(save).toHaveBeenCalledExactlyOnceWith(
      "ratecraft-report-2026-01-05.pdf",
    );
    expect(blocks[0]).toContain("Created on January 5, 2026");
    expect(print).not.toHaveBeenCalled();
  });
});

describe("the content", () => {
  test("AC-15.2: an offer report has every section and chart in the documented order", async () => {
    stubChartSize(700, 200);
    const { user } = openReport({ offer: "2000" });
    await user.click(getExportButton());

    expect(getTitles()).toEqual(ORIGINAL_TITLES);
    expect(
      document.querySelectorAll("[data-pdf] svg.recharts-surface"),
    ).toHaveLength(5);
    expect(blocks[0]).toContain("RateCraft");
    expect(blocks[0]).toContain("US dollars (USD) and before taxes");
  });

  test("AC-15.2: shows the same amounts as the report", async () => {
    const { user } = openReport({ offer: "2000", existingRate: "30" });
    const sections = [
      "Summary",
      "Recommendation",
      "Hourly rate",
      "Project price",
      "Earnings from this offer",
      "Target achievement",
    ];
    const getText = (root: ParentNode, name: string) =>
      [...root.querySelectorAll("section")].find(
        (section) => section.querySelector("h2")?.textContent === name,
      )?.textContent;
    const onScreen = sections.map((name) =>
      getAmounts(getText(document.querySelector("main")!, name)),
    );

    await user.click(getExportButton());

    const inPdf = sections.map((name) => getAmounts(getText(exported, name)));
    onScreen.forEach((amounts, index) => {
      expect(inPdf[index]?.size).toBeGreaterThan(0);
      expect(inPdf[index]).toEqual(amounts);
    });
    expect(blocks.join()).toContain("Your existing rate is below your minimum");
    expect(blocks.join()).toContain(
      "This price is below your minimum acceptable offer",
    );
  });

  test("AC-15.5: a pricing-only report has no results of an offer", async () => {
    await exportReport({ offer: "" });

    expect(getTitles()).toEqual([
      "Your report",
      "Summary",
      "Project price",
      "What the price is made of",
      "Price and minimum offer",
      "How the amounts compare",
      "Hourly rate",
      ...INPUT_TITLES,
    ]);
    expect(blocks.join()).toContain("No offer was provided");
    expect(blocks.join()).not.toMatch(
      /net project earnings|effective hourly earnings|target achievement/i,
    );
  });

  test("AC-15.3, AC-20.10: an active simulation follows the original results with its label", async () => {
    await exportReport({ offer: "2000" }, "2400");

    expect(getTitles().slice(0, RESULT_TITLES.length + 3)).toEqual([
      ...RESULT_TITLES,
      "Negotiation simulator",
      "Hourly earnings by offer",
      "Original and simulated",
    ]);
    const charts = blocks.at(-3);
    expect(charts).toContain("Simulated offer of $2,400.00$49.00 an hour");
    expect(charts).toContain("Original net project earnings$1,600.00");
    expect(charts).toContain("Simulated net project earnings$1,960.00");
    const simulation = blocks.at(-2);
    expect(simulation).toMatch(/Simulated.*\$2,400\.00.*\$1,960\.00/);
    expect(simulation).toMatch(/Original.*\$2,000\.00.*\$1,600\.00/);
    expect(simulation).toContain("Consider accepting");
    expect([...blocks.slice(0, -3), blocks.at(-1)].join()).not.toContain(
      "$2,400.00",
    );
  });

  test("AC-15.3: a pricing-only report can have a simulation", async () => {
    await exportReport({ offer: "" }, "2400");

    expect(blocks.at(-2)).toMatch(/Simulated.*\$2,400\.00/);
    expect(blocks.at(-2)).not.toContain("Original");
    expect(blocks.at(-3)).toContain("Simulated offer of $2,400.00");
    expect(blocks.at(-3)).not.toContain("Original");
  });

  test.each([
    ["empty", ""],
    ["invalid", "abc"],
    ["equal to the offer", "2000.00"],
  ])(
    "AC-15.4, AC-20.10: no simulated value when it is %s",
    async (_, simulated) => {
      await exportReport({ offer: "2000" }, simulated);

      expect(getTitles()).toEqual(ORIGINAL_TITLES);
      expect(blocks.join()).not.toContain("Simulated");
    },
  );

  test("AC-15.4: no simulated section after a reset", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");
    await user.click(screen.getByRole("button", { name: /reset/i }));
    await user.click(getExportButton());

    expect(getTitles()).toEqual(ORIGINAL_TITLES);
  });

  test("AC-15.6: inputs are text, and nothing can be used or focused", async () => {
    await exportReport({ offer: "2000", existingRate: "60" }, "2400");

    expect(blocks.at(-1)).toContain("Desired monthly income$5,000.00");
    expect(blocks.at(-1)).toContain("Existing hourly rate$60.00");
    expect(
      exported.querySelectorAll(
        "button, input, select, textarea, a, [tabindex='0'], [role='tooltip']",
      ),
    ).toHaveLength(0);
    expect(exported).toHaveAttribute("inert");
  });

  test("AC-15.12: is light on its own, while the page stays dark", async () => {
    stubDeviceTheme("dark");
    const { user } = openReport();
    await user.click(getExportButton());

    expect(exported).toHaveAttribute("data-theme", "light");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});

function getAmounts(text: string | undefined) {
  return new Set(text?.match(/−?\$[\d,]+\.\d\d|−?[\d.]+%/g));
}

describe("progress and failure", () => {
  test("US-15: the keyboard reaches the main action before the one that discards everything", () => {
    openReport();

    expect(
      getExportButton().compareDocumentPosition(
        screen.getByRole("button", { name: "Start over" }),
      ),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  test("AC-15.9: shows progress, and a second export cannot start", async () => {
    const { user } = openReport();
    const button = getExportButton();
    expect(button).toHaveAccessibleName("Export PDF");

    await user.click(button);
    expect(button).toHaveAccessibleName("Creating PDF…");
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveFocus();
    expect(
      screen.getByText("Creating PDF…", { selector: "[role=status]" }),
    ).toBeInTheDocument();

    await user.click(button);
    await user.keyboard("{Enter}");
    expect(createPdf).toHaveBeenCalledOnce();

    await settle(() => finish());
    expect(button).toHaveAccessibleName("Export PDF");
    expect(
      screen.getByText("PDF downloaded", { selector: "[role=status]" }),
    ).toBeInTheDocument();
    expect(document.querySelector("[data-pdf]")).toBeNull();
    expect(save).toHaveBeenCalledOnce();
  });

  test("AC-15.10: a failure keeps the report and simulation, and the user can try again", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");
    const stored = JSON.stringify(sessionStorage);

    await user.click(getExportButton());
    await settle(() => fail());

    expect(screen.getByRole("alert")).toHaveTextContent(
      "The PDF could not be createdYour report is unchanged. Try again.",
    );
    expect(screen.queryByText("PDF downloaded")).not.toBeInTheDocument();
    expect(save).not.toHaveBeenCalled();
    expect(document.querySelector("[data-pdf]")).toBeNull();
    expect(
      screen.getByRole("textbox", { name: "Simulated offer" }),
    ).toHaveValue("2400");
    expect(JSON.stringify(sessionStorage)).toBe(stored);

    await user.click(getExportButton());
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    await settle(() => finish());
    expect(save).toHaveBeenCalledOnce();
  });

  test("AC-15.10: a download that fails is also reported", async () => {
    save.mockImplementation(() => {
      throw new Error("Blocked");
    });
    await exportReport();

    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  test("US-15: changes during an export do not mix into the file", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");
    await user.click(getExportButton());
    const before = document.querySelector("[data-pdf]")?.textContent;

    const field = screen.getByRole("textbox", { name: "Simulated offer" });
    await user.clear(field);
    await user.type(field, "2300");

    expect(document.querySelector("[data-pdf]")?.textContent).toBe(before);
    expect(createPdf).toHaveBeenCalledOnce();
  });

  test("US-15: leaving the report cancels the download", async () => {
    const { user } = openReport();
    await user.click(getExportButton());
    await user.click(screen.getByRole("button", { name: "Edit goals" }));
    await settle(() => finish());

    expect(document.querySelector("[data-pdf]")).toBeNull();
    expect(save).not.toHaveBeenCalled();
  });
});
