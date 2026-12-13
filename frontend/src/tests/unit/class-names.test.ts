import { expect, test } from "vitest";

import { cn } from "@/helpers/class-names";
import tokens from "@/styles/tokens.css?raw";

function listTokenNames(namespace: string): string[] {
  const pattern = new RegExp(`--${namespace}-([a-z][a-z-]*[a-z]):`, "g");
  return [...tokens.matchAll(pattern)].flatMap(([, name]) =>
    name && !name.includes("--") ? [name] : [],
  );
}

const textSizes = listTokenNames("text");

test("finds the text sizes of the Design System", () => {
  expect(textSizes).toHaveLength(9);
});

test.each(textSizes)(
  "keeps the text size %s together with a text color",
  (size) => {
    expect(cn(`text-${size}`, "text-primary")).toBe(
      `text-${size} text-primary`,
    );
    expect(cn("text-unknown-size", `text-${size}`)).toContain(`text-${size}`);
  },
);

test.each([
  ["text-body text-small", "text-small"],
  ["rounded-control rounded-card", "rounded-card"],
  ["shadow-card shadow-raised", "shadow-raised"],
  ["p-card p-6", "p-6"],
  ["px-4 px-page-edge", "px-page-edge"],
  ["size-icon-small size-icon", "size-icon"],
  ["max-w-content max-w-form", "max-w-form"],
])("of %s, the later one wins", (classNames, expected) => {
  expect(cn(classNames)).toBe(expected);
});

test("leaves out conditions that do not apply", () => {
  expect(cn("p-4", false, undefined, "text-body")).toBe("p-4 text-body");
});
