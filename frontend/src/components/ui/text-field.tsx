import { CircleAlert } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/helpers/class-names";

interface TextFieldProps {
  name: string;
  label: string;
  /** Shown before the value, such as "$". */
  prefix?: string;
  /** Shown after the value, such as "%" or "hours". */
  suffix?: string;
  help: string;
  value: string;
  /** What is wrong with the value. The field decides when to show it. */
  error: string | undefined;
  /** True after the user tried to continue, when every error is shown. */
  isSubmitted: boolean;
  onChange: (text: string) => void;
}

/** A field for a number. It shows its error after the user leaves it or tries to continue. */
export function TextField({
  name,
  label,
  prefix,
  suffix,
  help,
  value,
  error,
  isSubmitted,
  onChange,
}: TextFieldProps) {
  const id = useId();
  const unitId = `${id}-unit`;
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;
  // Invalid text that is already there was typed before a refresh or Back, so its error returns (AC-11.1).
  const [isVisited, setIsVisited] = useState(
    error !== undefined && value !== "",
  );
  const visibleError = isVisited || isSubmitted ? error : undefined;

  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-2 text-label">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          name={name}
          type="text"
          inputMode="decimal"
          // Otherwise the browser could remember amounts after the session ends.
          autoComplete="off"
          value={value}
          aria-invalid={visibleError !== undefined}
          aria-describedby={cn(
            (prefix ?? suffix) && unitId,
            helpId,
            visibleError && errorId,
          )}
          onChange={(event) => onChange(event.target.value)}
          onBlur={() => setIsVisited(true)}
          className={cn(
            "min-h-control w-full min-w-0 rounded-control border border-input-border bg-surface px-3 py-2 text-body tabular-nums",
            prefix && "pl-8",
            suffix && "pr-18",
            visibleError && "border-destructive",
          )}
        />
        {(prefix ?? suffix) && (
          <span
            id={unitId}
            className={cn(
              "pointer-events-none absolute text-muted-foreground",
              prefix ? "left-3" : "right-3",
            )}
          >
            {prefix ?? suffix}
          </span>
        )}
      </div>
      {/* Stays on the page, because a screen reader only announces changes in an area that it knows. */}
      <div aria-live="polite">
        {visibleError && (
          <p
            id={errorId}
            className="mt-1 flex items-start gap-2 text-small text-destructive"
          >
            <CircleAlert
              aria-hidden="true"
              className="mt-0.5 size-icon-small shrink-0"
            />
            {visibleError}
          </p>
        )}
      </div>
      <p id={helpId} className="mt-1 text-small text-muted-foreground">
        {help}
      </p>
    </div>
  );
}
