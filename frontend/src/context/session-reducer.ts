import { WIZARD_STEPS } from "@/constants/wizard-steps";
import { STEP_SCHEMAS, validateInputs } from "@/schemas/input-schemas";
import type { InputDrafts } from "@/types/inputs";
import type {
  Screen,
  SessionAction,
  SessionState,
  WizardStep,
} from "@/types/session";

export const INITIAL_SESSION: SessionState = {
  screen: "home",
  isOpenedFromReport: false,
  inputs: {
    monthlyIncome: "",
    monthlyExpenses: "",
    billableHours: "",
    commissionPercent: "",
    existingRate: "",
    projectHours: "",
    contingencyPercent: "",
    projectExpenses: "",
    offer: "",
  },
  simulatedOffer: undefined,
};

const SCREEN_ORDER: readonly Screen[] = ["home", ...WIZARD_STEPS, "report"];

function isWizardStep(screen: Screen): screen is WizardStep {
  return screen !== "home" && screen !== "report";
}

function isStepValid(step: WizardStep, inputs: InputDrafts): boolean {
  return validateInputs(STEP_SCHEMAS[step], inputs).isValid;
}

/** Opens the report, or the first step that prevents it. */
function openReport(session: SessionState): SessionState {
  const invalidStep = WIZARD_STEPS.find(
    (step) => !isStepValid(step, session.inputs),
  );

  return invalidStep
    ? { ...session, screen: invalidStep }
    : { ...session, screen: "report", isOpenedFromReport: false };
}

function continueFrom(session: SessionState): SessionState {
  const { screen, inputs } = session;

  if (!isWizardStep(screen) || !isStepValid(screen, inputs)) {
    return session;
  }

  switch (screen) {
    case "step-1":
      return { ...session, screen: "step-2" };
    case "step-2":
      return { ...session, screen: "step-3" };
    case "step-3":
      return openReport(session);
  }
}

function goBack(session: SessionState): SessionState {
  switch (session.screen) {
    case "step-2":
      return { ...session, screen: "step-1" };
    case "step-3":
      return { ...session, screen: "step-2" };
    default:
      return session;
  }
}

/** An invalid step opens as it was, but nothing after it can open (TDR-04). */
function restore(session: SessionState): SessionState {
  const reachable = openReport(session);

  return SCREEN_ORDER.indexOf(session.screen) <
    SCREEN_ORDER.indexOf(reachable.screen)
    ? session
    : reachable;
}

/** Every change of the session. An action that is impossible on the current screen changes nothing. */
export function sessionReducer(
  session: SessionState,
  action: SessionAction,
): SessionState {
  const { screen, inputs } = session;

  switch (action.type) {
    case "started":
      return screen === "home"
        ? { ...INITIAL_SESSION, screen: "step-1" }
        : session;

    case "input-changed":
      // The same text is no change, so it keeps the simulation (AC-02.5).
      return isWizardStep(screen) && inputs[action.name] !== action.text
        ? {
            ...session,
            inputs: { ...inputs, [action.name]: action.text },
            simulatedOffer: undefined,
          }
        : session;

    case "continued":
      return continueFrom(session);

    case "went-back":
      return goBack(session);

    case "edit-opened":
      return screen === "report"
        ? { ...session, screen: action.step, isOpenedFromReport: true }
        : session;

    case "report-updated":
      return isWizardStep(screen) && session.isOpenedFromReport
        ? openReport(session)
        : session;

    case "simulated-offer-changed":
      return screen === "report"
        ? { ...session, simulatedOffer: action.text }
        : session;

    case "simulation-reset":
      return screen === "report"
        ? { ...session, simulatedOffer: undefined }
        : session;

    case "discarded":
      return INITIAL_SESSION;

    case "restored":
      return screen === "home" ? restore(action.session) : session;
  }
}
