import { describe, expect, test } from "vitest";

import {
  allInputsSchema,
  offerInputSchema,
  pricingInputsSchema,
  projectInputsSchema,
  rateInputsSchema,
  validateField,
  validateInputs,
} from "@/schemas/input-schemas";
import { createDrafts } from "@/tests/setup/input-drafts";
import type { PricingInputs, RateInputs } from "@/types/financial";
import type { InputName, InputsValidation } from "@/types/inputs";

// Limits and messages are written out from the user stories, and never read from the constants.
// Otherwise, these tests would accept a wrong limit.

const FORMAT_MESSAGE =
  "Enter a plain number such as 1000.50, without commas or symbols";
const DECIMALS_MESSAGE = "Enter a number with at most 2 decimal places";

/** The exact value as text, "blank" for an absent value, or the error message. */
function describeField(name: InputName, text: string): string {
  const result = validateField(name, text);

  return result.isValid ? (result.value?.toFixed() ?? "blank") : result.message;
}

const FIELDS: {
  criterion: string;
  name: InputName;
  accepted: [text: string, value: string][];
  rejected: string[];
  range: string;
}[] = [
  {
    criterion: "AC-10.1",
    name: "monthlyIncome",
    accepted: [
      ["1.00", "1"],
      ["1000000.00", "1000000"],
    ],
    rejected: ["0.99", "1000000.01"],
    range: "Enter a monthly income between $1.00 and $1,000,000.00",
  },
  {
    criterion: "AC-10.2",
    name: "monthlyExpenses",
    accepted: [
      ["0", "0"],
      ["1000000.00", "1000000"],
    ],
    rejected: ["1000000.01"],
    range: "Enter monthly expenses between $0.00 and $1,000,000.00",
  },
  {
    criterion: "AC-10.3",
    name: "billableHours",
    accepted: [
      ["1.00", "1"],
      ["744.00", "744"],
    ],
    rejected: ["0.99", "744.01"],
    range: "Enter billable hours between 1 and 744",
  },
  {
    criterion: "AC-10.4",
    name: "commissionPercent",
    accepted: [
      ["0", "0"],
      ["50", "50"],
    ],
    rejected: ["50.01"],
    range: "Enter a commission between 0% and 50%",
  },
  {
    criterion: "AC-10.5",
    name: "projectHours",
    accepted: [
      ["0.01", "0.01"],
      ["10000.00", "10000"],
    ],
    rejected: ["0", "10000.01"],
    range: "Enter project hours between 0.01 and 10,000",
  },
  {
    criterion: "AC-10.6",
    name: "contingencyPercent",
    accepted: [
      ["0", "0"],
      ["100", "100"],
    ],
    rejected: ["100.01"],
    range: "Enter a contingency between 0% and 100%",
  },
  {
    criterion: "AC-10.7",
    name: "projectExpenses",
    accepted: [
      ["0", "0"],
      ["1000000.00", "1000000"],
    ],
    rejected: ["1000000.01"],
    range: "Enter project expenses between $0.00 and $1,000,000.00",
  },
  {
    criterion: "AC-10.8",
    name: "existingRate",
    accepted: [
      ["", "blank"],
      ["1.00", "1"],
      ["10000.00", "10000"],
    ],
    rejected: ["0.99", "10000.01"],
    range:
      "Enter an hourly rate between $1.00 and $10,000.00, or leave it blank",
  },
  {
    criterion: "AC-10.9 and AC-08.6",
    name: "offer",
    accepted: [
      ["", "blank"],
      ["0.01", "0.01"],
      ["100000000.00", "100000000"],
    ],
    rejected: ["0", "100000000.01"],
    range:
      "Enter an offer between $0.01 and $100,000,000.00, or leave it blank",
  },
];

describe.each(FIELDS)("$criterion $name", (field) => {
  const { name, range } = field;

  test.each(field.accepted)("accepts '%s' as exactly %s", (text, value) => {
    expect(describeField(name, text)).toBe(value);
  });

  test.each(field.rejected)("rejects %s and gives the range", (text) => {
    expect(describeField(name, text)).toBe(range);
  });

  test("rejects −0.01 as not a plain number", () => {
    expect(describeField(name, "-0.01")).toBe(FORMAT_MESSAGE);
  });
});

test.each<InputName>([
  "monthlyIncome",
  "monthlyExpenses",
  "billableHours",
  "commissionPercent",
  "projectHours",
  "contingencyPercent",
  "projectExpenses",
])("AC-10.12 %s is required, also with only spaces", (name) => {
  const range = FIELDS.find((field) => field.name === name)?.range;

  expect(describeField(name, "")).toBe(`This field is required. ${range}`);
  expect(describeField(name, "  ")).toBe(`This field is required. ${range}`);
});

test("an optional field with only spaces is blank", () => {
  expect(describeField("offer", "  ")).toBe("blank");
  expect(describeField("existingRate", "  ")).toBe("blank");
});

test.each(["120.555", "120.500", "0.999", "99999.999"])(
  "AC-10.10 %s has too many decimals and is not rounded",
  (text) => {
    expect(describeField("billableHours", text)).toBe(DECIMALS_MESSAGE);
    expect(describeField("offer", text)).toBe(DECIMALS_MESSAGE);
  },
);

test.each([
  "abc",
  "1e5",
  "1,000",
  "$50",
  "Infinity",
  "NaN",
  "1.2.3",
  ".",
  "-1",
  "−1",
  "+1",
  "1 000",
  "0x1F",
  "1_000",
  "１２",
  "50%",
  // Also has too many decimals, and still gives only one error.
  "1,000.555",
])("AC-10.11 '%s' is not a plain number", (text) => {
  expect(describeField("monthlyIncome", text)).toBe(FORMAT_MESSAGE);
  expect(describeField("offer", text)).toBe(FORMAT_MESSAGE);
});

test.each([
  [".5", "0.5"],
  ["5.", "5"],
  ["007", "7"],
  [" 5 ", "5"],
  ["12.25", "12.25"],
])("DD-02 '%s' is a plain number", (text, value) => {
  expect(describeField("projectHours", text)).toBe(value);
});

test("AC-10.11 very long text is rejected without a delay", () => {
  // A pattern that can match digits in several ways needs longer than the time limit of a test.
  expect(describeField("offer", `${"1".repeat(200_000)}x`)).toBe(
    FORMAT_MESSAGE,
  );
});

/** Exact values as text, or the names of the invalid fields. */
function summarize<Values extends object>(result: InputsValidation<Values>) {
  return result.isValid
    ? Object.fromEntries(
        Object.entries(result.values).map(([name, value]) => [
          name,
          String(value),
        ]),
      )
    : result.errors.map(({ name }) => name);
}

test("AC-09.5 step 1 is valid while the later steps are empty", () => {
  const drafts = createDrafts({
    projectHours: "",
    contingencyPercent: "",
    projectExpenses: "",
    offer: "",
  });
  const rates: InputsValidation<RateInputs> = validateInputs(
    rateInputsSchema,
    drafts,
  );

  expect(summarize(rates)).toEqual({
    monthlyIncome: "5000",
    monthlyExpenses: "500",
    billableHours: "120",
    commissionPercent: "10",
  });
  expect(summarize(validateInputs(projectInputsSchema, drafts))).toEqual([
    "projectHours",
    "contingencyPercent",
    "projectExpenses",
  ]);
});

test("pricing inputs combine steps 1 and 2, and a blank existing rate is explicitly absent", () => {
  const pricing: InputsValidation<PricingInputs> = validateInputs(
    pricingInputsSchema,
    createDrafts({ offer: "abc" }),
  );

  expect(summarize(pricing)).toEqual({
    monthlyIncome: "5000",
    monthlyExpenses: "500",
    billableHours: "120",
    commissionPercent: "10",
    existingRate: "undefined",
    projectHours: "40",
    contingencyPercent: "10",
    projectExpenses: "200",
  });
});

test("AC-08.1 step 3 is valid without an offer", () => {
  expect(
    summarize(validateInputs(offerInputSchema, createDrafts({ offer: "" }))),
  ).toEqual({ offer: "undefined" });
  expect(summarize(validateInputs(allInputsSchema, createDrafts()))).toEqual(
    expect.objectContaining({ projectExpenses: "200", offer: "2500" }),
  );
});

test("AC-10.14 errors are in the order of the fields, with one for each field", () => {
  const result = validateInputs(
    allInputsSchema,
    createDrafts({
      offer: "0",
      existingRate: "abc",
      billableHours: "120.555",
      monthlyIncome: "",
    }),
  );

  expect(result).toEqual({
    isValid: false,
    errors: [
      {
        name: "monthlyIncome",
        message:
          "This field is required. Enter a monthly income between $1.00 and $1,000,000.00",
      },
      { name: "billableHours", message: DECIMALS_MESSAGE },
      { name: "existingRate", message: FORMAT_MESSAGE },
      {
        name: "offer",
        message:
          "Enter an offer between $0.01 and $100,000,000.00, or leave it blank",
      },
    ],
  });
});
