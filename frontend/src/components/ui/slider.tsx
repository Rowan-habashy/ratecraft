import { Slider as RadixSlider } from "radix-ui";
import { useId } from "react";

interface SliderProps {
  label: string;
  /** Positions are whole numbers. The texts say what they stand for. */
  position: number;
  firstPosition: number;
  lastPosition: number;
  /** What a screen reader says for the current position. */
  valueText: string;
  startText: string;
  endText: string;
  onChange: (position: number) => void;
}

/** For trying values. It always belongs to a text field with the same value. */
export function Slider({
  label,
  position,
  firstPosition,
  lastPosition,
  valueText,
  startText,
  endText,
  onChange,
}: SliderProps) {
  const labelId = useId();

  return (
    <div className="flex flex-col">
      <p id={labelId} className="mb-2 text-label">
        {label}
      </p>
      <RadixSlider.Root
        min={firstPosition}
        max={lastPosition}
        value={[position]}
        onValueChange={([newPosition]) => {
          if (newPosition !== undefined) {
            onChange(newPosition);
          }
        }}
        // A finger can still scroll the page up and down from here.
        className="relative flex min-h-control w-full cursor-pointer touch-pan-y items-center select-none"
      >
        <RadixSlider.Track className="relative h-2 grow overflow-hidden rounded-full bg-input-border">
          <RadixSlider.Range className="absolute h-full bg-primary" />
        </RadixSlider.Track>
        <RadixSlider.Thumb
          aria-labelledby={labelId}
          aria-valuetext={valueText}
          className="block size-6 rounded-full border-2 border-surface bg-primary shadow-raised"
        />
      </RadixSlider.Root>
      <div
        aria-hidden="true"
        className="mt-1 flex flex-wrap justify-between gap-x-4 text-caption text-muted-foreground tabular-nums"
      >
        <span>{startText}</span>
        <span className="ml-auto">{endText}</span>
      </div>
    </div>
  );
}
