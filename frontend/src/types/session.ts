import type { InputDrafts, InputName } from "@/types/inputs";

export type WizardStep = "step-1" | "step-2" | "step-3";

export type Screen = "home" | WizardStep | "report";

export interface SessionState {
  screen: Screen;
  /** Stays true from Edit until the report opens again, also when the user moves to another step. */
  isOpenedFromReport: boolean;
  inputs: InputDrafts;
  /** As typed. Undefined when the user has not changed it, and empty when the user emptied it. */
  simulatedOffer: string | undefined;
}

export type SessionAction =
  | { type: "started" }
  | { type: "input-changed"; name: InputName; text: string }
  | { type: "continued" }
  | { type: "went-back" }
  | { type: "edit-opened"; step: WizardStep }
  | { type: "report-updated" }
  | { type: "simulated-offer-changed"; text: string }
  | { type: "simulation-reset" }
  | { type: "discarded" }
  | { type: "restored"; session: SessionState };

export type SessionNotice = "session-not-restored" | "progress-not-saved";
