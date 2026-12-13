import { useEffect, useRef, useState } from "react";

const PAUSE_IN_MILLISECONDS = 1000;

/**
 * Reads changed text to screen reader users after a pause in typing. The text that is there at first is
 * already part of the page, so it is not announced.
 */
export function Announcement({ text }: { text: string }) {
  const [announced, setAnnounced] = useState("");
  const latestText = useRef(text);

  useEffect(() => {
    if (latestText.current === text) {
      return;
    }

    latestText.current = text;
    const timer = setTimeout(() => setAnnounced(text), PAUSE_IN_MILLISECONDS);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <p role="status" className="sr-only">
      {announced}
    </p>
  );
}
