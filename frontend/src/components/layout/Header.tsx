import { ThemeSwitch } from "@/components/layout/ThemeSwitch";

export function Header() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-6 gap-y-2 px-page-edge py-3">
        <p className="text-section-title text-primary">RateCraft</p>
        <ThemeSwitch />
      </div>
    </header>
  );
}
