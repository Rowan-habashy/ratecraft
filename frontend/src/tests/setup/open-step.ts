import userEvent from "@testing-library/user-event";

import { createDrafts } from "@/tests/setup/input-drafts";
import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";
import type { InputDrafts } from "@/types/inputs";
import type { WizardStep } from "@/types/session";

/** Opens a step as an earlier visit left it, with the reference inputs and the given changes. */
export function openStep(step: WizardStep, changes: Partial<InputDrafts> = {}) {
  storeSession({ screen: step, inputs: createDrafts(changes) });
  renderApp();
  return userEvent.setup();
}
