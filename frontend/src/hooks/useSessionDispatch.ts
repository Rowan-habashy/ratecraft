import { useContext } from "react";

import {
  SessionDispatchContext,
  type SessionDispatchContextValue,
} from "@/context/session-context";

/** For components that only send actions. They do not re-render when the session changes. */
export function useSessionDispatch(): SessionDispatchContextValue {
  const value = useContext(SessionDispatchContext);

  if (!value) {
    throw new Error("useSessionDispatch needs a SessionProvider above it.");
  }

  return value;
}
