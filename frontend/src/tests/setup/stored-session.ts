import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { createDrafts } from "@/tests/setup/input-drafts";
import type { SessionState } from "@/types/session";

/** Stores a report with the reference inputs and the given changes, as an earlier visit would. */
export function storeSession(changes: Partial<SessionState> = {}) {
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
