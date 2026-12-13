import {
  type ReactNode,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

import {
  SessionContext,
  SessionDispatchContext,
} from "@/context/session-context";
import { noticeReducer, type NoticeStatuses } from "@/context/session-notices";
import { INITIAL_SESSION, sessionReducer } from "@/context/session-reducer";
import {
  readStoredSession,
  saveSession,
  type StoredSession,
} from "@/context/session-storage";
import type { SessionNotice, SessionState } from "@/types/session";

const NOTICES: readonly SessionNotice[] = [
  "session-not-restored",
  "progress-not-saved",
];

function createSession(stored: StoredSession): SessionState {
  return stored.status === "found"
    ? sessionReducer(INITIAL_SESSION, {
        type: "restored",
        session: stored.session,
      })
    : INITIAL_SESSION;
}

function createNotices(stored: StoredSession): NoticeStatuses {
  return {
    "session-not-restored": stored.status === "damaged" ? "shown" : "hidden",
    "progress-not-saved": "hidden",
  };
}

export function SessionProvider({ children }: { children: ReactNode }) {
  // Read once while the state is created, so that home does not appear before a restored screen.
  const [stored] = useState(readStoredSession);
  const [session, dispatch] = useReducer(sessionReducer, stored, createSession);
  const [noticeStatuses, dispatchNotice] = useReducer(
    noticeReducer,
    stored,
    createNotices,
  );

  useEffect(() => {
    if (!saveSession(session)) {
      dispatchNotice({ type: "raised", notice: "progress-not-saved" });
    }
  }, [session]);

  const state = useMemo(
    () => ({
      session,
      notices: NOTICES.filter((notice) => noticeStatuses[notice] === "shown"),
    }),
    [session, noticeStatuses],
  );

  const actions = useMemo(
    () => ({
      dispatch,
      dismissNotice: (notice: SessionNotice) =>
        dispatchNotice({ type: "dismissed", notice }),
    }),
    [],
  );

  return (
    <SessionDispatchContext value={actions}>
      <SessionContext value={state}>{children}</SessionContext>
    </SessionDispatchContext>
  );
}
