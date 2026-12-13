import { act, render, renderHook, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { SessionProvider } from "@/context/SessionProvider";
import { useFinancialResults } from "@/hooks/useFinancialResults";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import { createDrafts } from "@/tests/setup/input-drafts";
import { renderApp } from "@/tests/setup/render-app";
import { blockStorage, fillStorage } from "@/tests/setup/storage-failures";
import type { OfferEvaluation } from "@/types/financial";
import type { InputDrafts, InputName } from "@/types/inputs";
import type { SessionAction, SessionState } from "@/types/session";

/** Opens the application's session, like loading the page. */
function openSession({ isStrict = false } = {}) {
  const { result, unmount } = renderHook(
    () => ({
      ...useSession(),
      ...useSessionDispatch(),
      results: useFinancialResults(),
    }),
    { wrapper: SessionProvider, reactStrictMode: isStrict },
  );

  return {
    get current() {
      return result.current;
    },
    send(...actions: SessionAction[]) {
      act(() => actions.forEach(result.current.dispatch));
    },
    dismiss(notice: Parameters<typeof result.current.dismissNotice>[0]) {
      act(() => result.current.dismissNotice(notice));
    },
    refresh() {
      unmount();
      return openSession({ isStrict });
    },
  };
}

function storeSession(changes: Partial<SessionState> = {}) {
  sessionStorage.setItem(
    SESSION_STORAGE_KEY,
    JSON.stringify({
      version: 1,
      session: {
        screen: "report",
        isOpenedFromReport: false,
        inputs: createDrafts(),
        ...changes,
      },
    }),
  );
}

/** Opens a stored report with the reference inputs and the given changes. */
function openReport(inputs: Partial<InputDrafts> = {}) {
  storeSession({ inputs: createDrafts(inputs) });
  return openSession();
}

function simulate(text: string): SessionAction {
  return { type: "simulated-offer-changed", text };
}

function change(name: InputName, text: string): SessionAction {
  return { type: "input-changed", name, text };
}

function describeOffer(evaluation: OfferEvaluation | undefined) {
  return (
    evaluation && {
      net: evaluation.results.netEarnings.toFixed(2),
      hourly: evaluation.results.effectiveHourlyEarnings.toFixed(2),
      achievement: evaluation.results.targetAchievementPercent.toFixed(1),
      decision: evaluation.recommendation.decision,
    }
  );
}

describe("saving and restoring", () => {
  test("a first visit opens home, without a notice or stored data", () => {
    const page = openSession();

    expect(page.current.session.screen).toBe("home");
    expect(page.current.notices).toEqual([]);
    expect(sessionStorage).toHaveLength(0);
  });

  test("AC-11.1: an unfinished step 2 returns with every value as typed", () => {
    const page = openSession();
    page.send(
      { type: "started" },
      change("monthlyIncome", " 5000.00 "),
      change("monthlyExpenses", "500"),
      change("billableHours", "120"),
      change("commissionPercent", "10"),
      { type: "continued" },
      change("projectHours", "4x"),
    );
    const before = page.current.session;
    expect(before.screen).toBe("step-2");

    expect(page.refresh().current.session).toEqual(before);
  });

  test("AC-11.2: a report returns with the same simulation and results", () => {
    const page = openReport();
    page.send(simulate("2400"));
    const before = page.current;

    const after = page.refresh().current;

    expect(after.session).toEqual(before.session);
    expect(JSON.stringify(after.results)).toBe(JSON.stringify(before.results));
    expect(describeOffer(after.results.simulatedOffer)?.net).toBe("1960.00");
  });

  test.each([[""], [undefined]])(
    "a simulated offer of %j stays as it was",
    (simulatedOffer) => {
      storeSession({ simulatedOffer });

      expect(openSession().current.session.simulatedOffer).toBe(simulatedOffer);
    },
  );

  test("a stored report with an invalid input opens the first invalid step", () => {
    const page = openReport({ projectHours: "0" });

    expect(page.current.session.screen).toBe("step-2");
    expect(page.current.notices).toEqual([]);
  });

  test("a restored screen is there from the first render", () => {
    storeSession();
    const screens: string[] = [];
    function Screen() {
      screens.push(useSession().session.screen);
      return null;
    }

    render(<Screen />, { wrapper: SessionProvider });

    expect(new Set(screens)).toEqual(new Set(["report"]));
  });
});

describe("AC-11.3: damaged data", () => {
  const valid = {
    screen: "report",
    isOpenedFromReport: false,
    inputs: createDrafts(),
  };
  const incomplete: Partial<InputDrafts> = createDrafts();
  delete incomplete.offer;

  test.each([
    ["broken text", "{"],
    ["no text", ""],
    ["null", "null"],
    ["another version", JSON.stringify({ version: 2, session: valid })],
    ["no version", JSON.stringify({ session: valid })],
    [
      "an unknown screen",
      JSON.stringify({ version: 1, session: { ...valid, screen: "step-4" } }),
    ],
    [
      "home, which is never stored",
      JSON.stringify({ version: 1, session: { ...valid, screen: "home" } }),
    ],
    [
      "a missing input",
      JSON.stringify({ version: 1, session: { ...valid, inputs: incomplete } }),
    ],
    [
      "a number instead of text",
      JSON.stringify({
        version: 1,
        session: { ...valid, inputs: { ...createDrafts(), offer: 2500 } },
      }),
    ],
    [
      "an unknown value",
      JSON.stringify({ version: 1, session: { ...valid, extra: 1 } }),
    ],
  ])("%s is discarded with a notice", (_name, text) => {
    for (const isStrict of [false, true]) {
      sessionStorage.setItem(SESSION_STORAGE_KEY, text);
      const page = openSession({ isStrict });

      expect(page.current.session.screen).toBe("home");
      expect(page.current.notices).toEqual(["session-not-restored"]);
      expect(sessionStorage).toHaveLength(0);
    }
  });

  test("the notice stays until it is dismissed, and does not return", () => {
    sessionStorage.setItem(SESSION_STORAGE_KEY, "{");
    const page = openSession();

    page.send({ type: "started" });
    expect(page.current.notices).toEqual(["session-not-restored"]);

    page.dismiss("session-not-restored");
    expect(page.current.notices).toEqual([]);
    expect(page.refresh().current.notices).toEqual([]);
  });
});

describe("AC-11.4: storage that fails", () => {
  test("with blocked storage, everything works and the notice appears once", () => {
    blockStorage();
    const page = openSession();
    expect(page.current.notices).toEqual(["progress-not-saved"]);

    page.dismiss("progress-not-saved");
    page.send({ type: "started" }, change("monthlyIncome", "5000"));

    expect(page.current.session.inputs.monthlyIncome).toBe("5000");
    expect(page.current.notices).toEqual([]);
  });

  test("when storage becomes full, the older session does not return", () => {
    const page = openReport();
    expect(page.current.notices).toEqual([]);

    fillStorage();
    page.send(simulate("2400"));

    expect(page.current.session.simulatedOffer).toBe("2400");
    expect(page.current.notices).toEqual(["progress-not-saved"]);
    expect(page.refresh().current.session.screen).toBe("home");
  });
});

test("AC-12.3 and AC-12.6: Discard leaves nothing behind", () => {
  const page = openReport();
  page.send(simulate("2400"), { type: "discarded" });

  expect(page.current.session.screen).toBe("home");
  expect(sessionStorage).toHaveLength(0);

  const next = page.refresh();
  next.send({ type: "started" });
  expect(Object.values(next.current.session.inputs).join("")).toBe("");
  expect(next.current.session.simulatedOffer).toBeUndefined();
});

test("AC-16.3: financial data is only in Session Storage", () => {
  const page = openReport();
  page.send(simulate("2400"));

  expect(Object.keys(sessionStorage)).toEqual([SESSION_STORAGE_KEY]);
  expect(localStorage).toHaveLength(0);
  expect(document.cookie).toBe("");
});

describe("results", () => {
  test("AC-03.1 and AC-06.7: complete inputs give every original result", () => {
    const { results } = openReport().current;

    expect(results.rates?.minimumHourlyRate.toFixed(2)).toBe("50.93");
    expect(results.pricing?.estimatedProjectPrice.toFixed(2)).toBe("2463.15");
    expect(results.pricingInputs?.projectHours.toFixed()).toBe("40");
    expect(describeOffer(results.originalOffer)).toEqual({
      net: "2050.00",
      hourly: "51.25",
      achievement: "111.8",
      decision: "consider-accepting",
    });
    expect(results.simulatedOffer).toBeUndefined();
  });

  test.each<[string, InputName, string, string[]]>([
    ["an invalid step 1 input", "billableHours", "0", []],
    ["a missing step 2 input", "projectHours", "", ["rates"]],
    ["an invalid existing rate", "existingRate", "abc", ["rates"]],
    ["no offer (AC-08.3)", "offer", "", ["rates", "pricingInputs", "pricing"]],
    ["an invalid offer", "offer", "0", ["rates", "pricingInputs", "pricing"]],
  ])(
    "INV-13 and AC-09.6: %s removes the results that need it",
    (_name, input, text, present) => {
      const page = openReport();
      page.send({ type: "edit-opened", step: "step-1" }, change(input, text));

      const names = Object.entries(page.current.results)
        .filter(([, value]) => value !== undefined)
        .map(([name]) => name);
      expect(names).toEqual(present);
    },
  );

  test("AC-10.15: results return when the value is corrected", () => {
    const page = openReport();
    const before = JSON.stringify(page.current.results);

    page.send(
      { type: "edit-opened", step: "step-1" },
      change("billableHours", "x"),
      change("billableHours", "120"),
    );

    expect(JSON.stringify(page.current.results)).toBe(before);
  });
});

describe("simulation", () => {
  test("AC-14.1 and AC-14.2: is evaluated beside unchanged original results", () => {
    const page = openReport({ offer: "2000" });
    const before = page.current;

    page.send(simulate("2400"));
    const { session, results } = page.current;

    expect(describeOffer(results.simulatedOffer)).toEqual({
      net: "1960.00",
      hourly: "49.00",
      achievement: "106.9",
      decision: "consider-accepting",
    });
    expect(session.inputs).toBe(before.session.inputs);
    expect(results.pricing).toBe(before.results.pricing);
    expect(results.originalOffer).toBe(before.results.originalOffer);
    expect(results.originalOffer?.recommendation.decision).toBe("negotiate");
  });

  test("AC-14.4: Reset removes the simulated results", () => {
    const page = openReport();
    page.send(simulate("2400"), { type: "simulation-reset" });

    expect(page.current.results.simulatedOffer).toBeUndefined();
    expect(page.current.session.simulatedOffer).toBeUndefined();
  });

  test("AC-14.6: works without an original offer, which stays absent", () => {
    const page = openReport({ offer: "" });
    page.send(simulate("2400"));

    expect(describeOffer(page.current.results.simulatedOffer)?.net).toBe(
      "1960.00",
    );
    expect(page.current.results.originalOffer).toBeUndefined();
  });

  test.each(["200", "2259.25", "2259.26", "2400"])(
    "AC-14.7: %s gives the same results as original and as simulated offer",
    (text) => {
      const original = openReport({ offer: text }).current.results;
      const page = openReport({ offer: "" });
      page.send(simulate(text));

      expect(JSON.stringify(page.current.results.simulatedOffer)).toBe(
        JSON.stringify(original.originalOffer),
      );
    },
  );

  test.each(["0", "abc", "", "  "])(
    "AC-14.8: a simulated offer of '%s' is not active",
    (text) => {
      const page = openReport();
      page.send(simulate(text));

      expect(page.current.results.simulatedOffer).toBeUndefined();
      expect(page.current.results.originalOffer).toBeDefined();
    },
  );

  test.each(["2000", "2000.00", " 2000. "])(
    "AC-14.9: '%s' is the same as an original offer of 2000",
    (text) => {
      const page = openReport({ offer: "2000" });
      page.send(simulate(text));

      expect(page.current.results.simulatedOffer).toBeUndefined();
    },
  );
});

test("OQ-23: a component that only sends actions does not render again", () => {
  const renderSender = vi.fn();
  function Sender() {
    const { dispatch } = useSessionDispatch();
    renderSender();
    return <button onClick={() => dispatch({ type: "started" })}>Start</button>;
  }
  function CurrentScreen() {
    return <p>{useSession().session.screen}</p>;
  }
  render(
    <SessionProvider>
      <Sender />
      <CurrentScreen />
    </SessionProvider>,
  );

  act(() => screen.getByRole("button").click());

  expect(screen.getByText("step-1")).toBeVisible();
  expect(renderSender).toHaveBeenCalledTimes(1);
});

test("the hooks say clearly that the provider is missing", () => {
  vi.spyOn(console, "error").mockImplementation(() => undefined);

  expect(() => renderHook(useSession)).toThrow("SessionProvider");
  expect(() => renderHook(useSessionDispatch)).toThrow("SessionProvider");
});

test("the application checks the stored session when it opens", () => {
  sessionStorage.setItem(SESSION_STORAGE_KEY, "{");
  renderApp();

  expect(sessionStorage).toHaveLength(0);
});
