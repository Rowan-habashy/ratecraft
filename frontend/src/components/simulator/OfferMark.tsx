import type { ReactElement } from "react";

const CIRCLE_RADIUS = 6;
const DIAMOND_RADIUS = 8;

/** Each mark has its own shape, so that the color is not needed to tell them apart. */
export type MarkKind = "target" | "minimum" | "original" | "simulated";

/** The same dashes in the chart and its legend. */
export const MARK_DASHES = { target: "6 4", minimum: "2 3" } as const;

interface OfferDotProps {
  kind: "original" | "simulated";
  x: number;
  y: number;
}

/** A circle for the original offer, and a diamond for the simulated one. The edge separates it from the line. */
export function OfferDot({ kind, x, y }: OfferDotProps): ReactElement {
  const edge = { stroke: "var(--surface)", strokeWidth: 2 };

  return kind === "original" ? (
    <circle cx={x} cy={y} r={CIRCLE_RADIUS} fill="var(--primary)" {...edge} />
  ) : (
    <path
      d={`M${x},${y - DIAMOND_RADIUS} l${DIAMOND_RADIUS},${DIAMOND_RADIUS} l${-DIAMOND_RADIUS},${DIAMOND_RADIUS} l${-DIAMOND_RADIUS},${-DIAMOND_RADIUS} z`}
      fill="var(--information)"
      {...edge}
    />
  );
}

/** The mark as it looks in the chart, for the legend. */
export function MarkSymbol({ kind }: { kind: MarkKind }) {
  return (
    <svg viewBox="0 0 16 16" className="size-icon-small shrink-0">
      {kind === "original" || kind === "simulated" ? (
        <OfferDot kind={kind} x={8} y={8} />
      ) : (
        <path
          d={kind === "target" ? "M0,8 h16" : "M8,0 v16"}
          stroke="var(--foreground)"
          strokeWidth={2}
          strokeDasharray={MARK_DASHES[kind]}
        />
      )}
    </svg>
  );
}
