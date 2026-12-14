import { ThemeSwitch } from "@/components/layout/ThemeSwitch";
import { cn } from "@/helpers/class-names";

interface HeaderProps {
  /** As wide as the report below it (OQ-38). */
  isWide: boolean;
}

export function Header({ isWide }: HeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <div
        className={cn(
          "mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-page-edge py-3",
          isWide ? "max-w-report" : "max-w-content",
        )}
      >
        <p className="text-section-title text-primary">RateCraft</p>
        <ThemeSwitch />
      </div>
    </header>
  );
}
