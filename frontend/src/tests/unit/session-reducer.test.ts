import { describe, expect, test } from "vitest";

import { INITIAL_SESSION, sessionReducer } from "@/context/session-reducer";
import { createDrafts } from "@/tests/setup/input-drafts";
import type { Screen, SessionAction, SessionState } from "@/types/session";

/** A session with the reference inputs and an offer of $2,500. */
function createSession(
  screen: Screen,
  changes: Partial<SessionState> = {},
): SessionState {
  return {
    screen,
    isOpenedFromReport: false,
    inputs: createDrafts(),
    simulatedOffer: undefined,
    ...changes,
  };
}

const SCREENS: Screen[] = ["home", "step-1", "step-2", "step-3", "report"];

const POSSIBLE: { action: SessionAction; screens: Screen[] }[] = [
  { action: { type: "started" }, screens: ["home"] },
  {
    action: { type: "input-changed", name: "monthlyIncome", text: "6000" },
    screens: ["step-1", "step-2", "step-3"],
  },
  { action: { type: "continued" }, screens: ["step-1", "step-2", "step-3"] },
  { action: { type: "went-back" }, screens: ["step-2", "step-3"] },
  { action: { type: "edit-opened", step: "step-2" }, screens: ["report"] },
  // Also needs a step that was opened from the report. That is tested below.
  { action: { type: "report-updated" }, screens: [] },
  {
    action: { type: "simulated-offer-changed", text: "2400" },
    screens: ["report"],
  },
  { action: { type: "simulation-reset" }, screens: ["report"] },
  {
    action: { type: "restored", session: createSession("step-3") },
    screens: ["home"],
  },
];

describe("T007 criterion 1: actions on each screen", () => {
  test.each(
    POSSIBLE.flatMap(({ action, screens }) =>
      SCREENS.map((screen) => ({
        action,
        screen,
        type: action.type,
        effect: screens.includes(screen) ? "works" : "changes nothing",
      })),
    ),
  )("$type on $screen $effect", ({ action, screen, effect }) => {
    const session = createSession(screen);
    const changed = sessionReducer(session, action);

    if (effect === "works") {
      expect(changed).not.toBe(session);
    } else {
      expect(changed).toBe(session);
    }
  });
});

test("Start opens step 1 with an empty session", () => {
  expect(sessionReducer(createSession("home"), { type: "started" })).toEqual({
    ...INITIAL_SESSION,
    screen: "step-1",
  });
});

describe("Change input", () => {
  test("changes only its field, and clears the simulation (AC-02.5)", () => {
    const session = createSession("step-2", {
      isOpenedFromReport: true,
      simulatedOffer: "2400",
    });

    expect(
      sessionReducer(session, {
        type: "input-changed",
        name: "projectHours",
        text: "4x",
      }),
    ).toEqual({
      screen: "step-2",
      isOpenedFromReport: true,
      inputs: createDrafts({ projectHours: "4x" }),
      simulatedOffer: undefined,
    });
  });

  test("with the same text keeps everything, including the simulation", () => {
    const session = createSession("step-2", { simulatedOffer: "2400" });

    expect(
      sessionReducer(session, {
        type: "input-changed",
        name: "projectHours",
        text: "40",
      }),
    ).toBe(session);
  });
});

describe("Continue and Back", () => {
  test.each([
    ["step-1", "step-2"],
    ["step-2", "step-3"],
    ["step-3", "report"],
  ] as const)("AC-09.3: a valid %s continues to %s", (from, to) => {
    const session = createSession(from);

    expect(sessionReducer(session, { type: "continued" })).toEqual({
      ...session,
      screen: to,
    });
  });

  test.each([
    ["step-1", { billableHours: "" }],
    ["step-2", { existingRate: "abc" }],
    ["step-3", { offer: "0" }],
  ] as const)("AC-10.14: an invalid %s does not continue", (screen, inputs) => {
    const session = createSession(screen, { inputs: createDrafts(inputs) });

    expect(sessionReducer(session, { type: "continued" })).toBe(session);
  });

  test("AC-08.1: step 3 continues with a blank offer", () => {
    const session = createSession("step-3", {
      inputs: createDrafts({ offer: "" }),
    });

    expect(sessionReducer(session, { type: "continued" }).screen).toBe(
      "report",
    );
  });

  test.each([
    ["step-2", "step-1"],
    ["step-3", "step-2"],
  ] as const)(
    "AC-09.4: Back from %s opens %s and keeps everything",
    (from, to) => {
      const session = createSession(from, {
        isOpenedFromReport: true,
        inputs: createDrafts({ projectHours: "4x", offer: "0" }),
        simulatedOffer: "2400",
      });

      expect(sessionReducer(session, { type: "went-back" })).toEqual({
        ...session,
        screen: to,
      });
    },
  );
});

describe("Edit and Update report", () => {
  test("AC-02.5: opening a step and returning without a change keeps the simulation", () => {
    const report = createSession("report", { simulatedOffer: "2400" });
    const step = sessionReducer(report, {
      type: "edit-opened",
      step: "step-1",
    });

    expect(step).toEqual({
      ...report,
      screen: "step-1",
      isOpenedFromReport: true,
    });
    expect(sessionReducer(step, { type: "report-updated" })).toEqual(report);
  });

  test("the step after an edited step can also return to the report", () => {
    const step = createSession("step-1", { isOpenedFromReport: true });
    const next = sessionReducer(step, { type: "continued" });

    expect(next.isOpenedFromReport).toBe(true);
    expect(sessionReducer(next, { type: "report-updated" }).screen).toBe(
      "report",
    );
  });

  test("AC-02.6: an invalid edit stays on the step", () => {
    const step = createSession("step-2", {
      isOpenedFromReport: true,
      inputs: createDrafts({ projectHours: "" }),
    });

    expect(sessionReducer(step, { type: "report-updated" })).toEqual(step);
  });

  test("Update report opens the first invalid step, and stays an edit", () => {
    const step = createSession("step-3", {
      isOpenedFromReport: true,
      inputs: createDrafts({ billableHours: "0", projectHours: "" }),
    });

    expect(sessionReducer(step, { type: "report-updated" })).toEqual({
      ...step,
      screen: "step-1",
    });
  });
});

describe("Simulation", () => {
  test("INV-12: changes only the simulated offer, and Reset makes it untouched", () => {
    const report = createSession("report");
    const simulated = sessionReducer(report, {
      type: "simulated-offer-changed",
      text: "",
    });

    expect(simulated).toEqual({ ...report, simulatedOffer: "" });
    expect(simulated.inputs).toBe(report.inputs);
    expect(sessionReducer(simulated, { type: "simulation-reset" })).toEqual(
      report,
    );
  });
});

test.each(SCREENS)("AC-12.3: Discard on %s clears everything", (screen) => {
  const session = createSession(screen, {
    isOpenedFromReport: true,
    simulatedOffer: "2400",
  });

  expect(sessionReducer(session, { type: "discarded" })).toEqual(
    INITIAL_SESSION,
  );
});

describe("Restore", () => {
  function restore(session: SessionState) {
    return sessionReducer(INITIAL_SESSION, { type: "restored", session });
  }

  test.each(["step-1", "step-2", "step-3", "report"] as const)(
    "opens a valid session on %s exactly as it was",
    (screen) => {
      const session = createSession(screen, { simulatedOffer: "2400" });

      expect(restore(session)).toEqual(session);
    },
  );

  test("AC-11.1: an invalid step opens as it was", () => {
    const session = createSession("step-2", {
      inputs: createDrafts({ projectHours: "4x", projectExpenses: "" }),
    });

    expect(restore(session)).toEqual(session);
  });

  test.each(["step-2", "step-3", "report"] as const)(
    "%s with an invalid earlier step opens that step",
    (screen) => {
      const session = createSession(screen, {
        inputs: createDrafts({ billableHours: "745" }),
      });

      expect(restore(session)).toEqual({ ...session, screen: "step-1" });
    },
  );
});
