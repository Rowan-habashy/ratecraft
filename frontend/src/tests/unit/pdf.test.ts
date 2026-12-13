import { expect, test } from "vitest";

import { placeBlock, type BlockPlacement } from "@/helpers/pdf";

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
