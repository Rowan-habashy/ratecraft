import { useSyncExternalStore } from "react";

/** The same width as the "sm" classes. */
const WIDE_SCREEN = "(min-width: 40rem)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(WIDE_SCREEN);
  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
}

/** Only for what classes cannot do, such as an order that the keyboard must follow. */
export function useIsWideScreen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE_SCREEN).matches,
  );
}
