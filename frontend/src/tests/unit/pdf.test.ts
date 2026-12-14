import { expect, test, vi } from "vitest";

import {
  type BlockPlacement,
  createPdf,
  createPdfFileName,
  placeBlock,
} from "@/helpers/pdf";

const { capture } = vi.hoisted(() => ({ capture: vi.fn() }));
// The test environment cannot draw.
vi.mock("html2canvas-pro", () => ({ default: capture }));

// US Letter is 792 points high. Margins of 36 points leave 720 points, from 36 to 756.
const FULL_PAGE = 720;
// 24 px on an 800 px layout that is printed 540 points wide.
const GAP = 16.2;

function placeAll(heights: number[]): BlockPlacement[] {
  const placements: BlockPlacement[] = [];
  for (const height of heights) {
    placements.push(placeBlock(height, placements.at(-1)));
  }
  return placements;
}

test("T004 starts the first block at the top margin of page 1", () => {
  expect(placeBlock(100)).toEqual({ page: 1, top: 36, bottom: 136 });
});

test("T004 places a block that fits below the previous one", () => {
  const [, second] = placeAll([100, 200]);

  expect(second?.page).toBe(1);
  expect(second?.top).toBeCloseTo(136 + GAP);
  expect(second?.bottom).toBeCloseTo(336 + GAP);
});

test("AC-15.7 moves a block that does not fit to a new page instead of splitting it", () => {
  const remaining = FULL_PAGE - 400 - GAP;
  const placements = placeAll([400, remaining + 0.1, 50]);

  expect(placements.map(({ page }) => page)).toEqual([1, 2, 2]);
  expect(placements[1]?.top).toBe(36);
});

test("AC-15.7 keeps a block on the page when it fits exactly", () => {
  // A previous block that ends at 239.8 leaves exactly 500 points after the gap.
  const placement = placeBlock(500, { page: 1, top: 36, bottom: 239.8 });

  expect(placement.page).toBe(1);
  expect(placement.bottom).toBeCloseTo(756);
});

test("AC-15.7 gives a block as high as the page a page of its own", () => {
  const placements = placeAll([50, FULL_PAGE, 50]);

  expect(placements.map(({ page }) => page)).toEqual([1, 2, 3]);
  expect(placements[1]).toEqual({ page: 2, top: 36, bottom: 756 });
});

test("AC-15.7 refuses a block that is taller than a page instead of cutting it off", () => {
  expect(() => placeBlock(FULL_PAGE + 0.1)).toThrow();
});

test("AC-15.7, AC-15.8: larger text in the browser gives the same size in the PDF", async () => {
  Object.defineProperty(document, "fonts", {
    value: { ready: Promise.resolve() },
    configurable: true,
  });
  capture.mockResolvedValue(document.createElement("canvas"));
  const block = document.createElement("div");
  const width = vi.spyOn(block, "offsetWidth", "get");

  // The canvas has no image here, so only the capture settings can be checked.
  width.mockReturnValue(800);
  await createPdf([block]).catch(() => undefined);
  width.mockReturnValue(1600);
  await createPdf([block]).catch(() => undefined);

  expect(capture).toHaveBeenNthCalledWith(
    1,
    block,
    expect.objectContaining({ scale: 2, windowWidth: 1280 }),
  );
  expect(capture).toHaveBeenNthCalledWith(
    2,
    block,
    expect.objectContaining({ scale: 1, windowWidth: 2560 }),
  );
});

test("AC-15.1: the file name has the local day with two digits for month and day", () => {
  expect(createPdfFileName(new Date(2026, 0, 5, 23, 59))).toBe(
    "ratecraft-report-2026-01-05.pdf",
  );
  expect(createPdfFileName(new Date(2026, 11, 14, 0, 1))).toBe(
    "ratecraft-report-2026-12-14.pdf",
  );
});
