import { createContext, type Dispatch } from "react";

import type {
  SessionAction,
  SessionNotice,
  SessionState,
} from "@/types/session";

export interface SessionContextValue {
  session: SessionState;
  /** The notices to show now. */
  notices: SessionNotice[];
}

export interface SessionDispatchContextValue {
  dispatch: Dispatch<SessionAction>;
  dismissNotice: (notice: SessionNotice) => void;
}

// Two contexts, so that components that only send actions do not re-render when inputs change (OQ-23).
export const SessionContext = createContext<SessionContextValue | null>(null);

export const SessionDispatchContext =
  createContext<SessionDispatchContextValue | null>(null);
