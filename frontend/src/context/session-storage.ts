import {
  SESSION_FORMAT_VERSION,
  SESSION_STORAGE_KEY,
} from "@/constants/storage-keys";
import {
  readStoredText,
  removeStoredText,
  writeStoredText,
} from "@/helpers/browser-storage";
import { storedSessionSchema } from "@/schemas/stored-session-schema";
import type { SessionState } from "@/types/session";

export type StoredSession =
  | { status: "found"; session: SessionState }
  | { status: "missing" }
  | { status: "damaged" };

/** Text that is not JSON gives undefined, which the schema then reports as damaged. */
function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** Only reads. The first save removes damaged data. Blocked storage counts as missing, and saving reports it. */
export function readStoredSession(): StoredSession {
  const stored = readStoredText("session", SESSION_STORAGE_KEY);

  if (stored.status !== "found") {
    return { status: "missing" };
  }

  const result = storedSessionSchema.safeParse(parseJson(stored.text));

  return result.success
    ? { status: "found", session: result.data.session }
    : { status: "damaged" };
}

/** Returns whether the stored session is gone. */
export function removeStoredSession(): boolean {
  return removeStoredText("session", SESSION_STORAGE_KEY);
}

/** Makes storage match the session, and returns whether that worked. Home has no session, so nothing stays stored. */
export function saveSession(session: SessionState): boolean {
  if (session.screen === "home") {
    return removeStoredSession();
  }

  const isSaved = writeStoredText(
    "session",
    SESSION_STORAGE_KEY,
    JSON.stringify({ version: SESSION_FORMAT_VERSION, session }),
  );

  if (!isSaved) {
    // Full storage keeps the older session, which would bring back outdated figures after a refresh.
    removeStoredSession();
  }

  return isSaved;
}
