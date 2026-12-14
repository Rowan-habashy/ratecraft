import { useEffect, useRef } from "react";

import { Header } from "@/components/layout/Header";
import { SessionNotices } from "@/components/layout/SessionNotices";
import { CloseWizard } from "@/components/wizard/CloseWizard";
import { WIZARD_STEP_NAMES } from "@/constants/wizard-steps";
import { cn } from "@/helpers/class-names";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import { HomePage } from "@/pages/HomePage";
import { ReportPage } from "@/pages/ReportPage";
import { WizardPage } from "@/pages/WizardPage";

const PAGE_TITLES = {
  home: "RateCraft",
  ...WIZARD_STEP_NAMES,
  report: "Your report",
};

export function App() {
  const { session, notices } = useSession();
  const { dismissNotice } = useSessionDispatch();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { screen } = session;
  const isWizard = screen !== "home" && screen !== "report";
  const previousScreen = useRef(screen);

  useEffect(() => {
    document.title =
      screen === "home"
        ? PAGE_TITLES.home
        : `${PAGE_TITLES[screen]} – RateCraft`;

    // Not when RateCraft opens, because the user has not moved anywhere yet.
    if (previousScreen.current !== screen) {
      previousScreen.current = screen;
      titleRef.current?.focus({ preventScroll: true });
      document.documentElement.scrollTop = 0;
    }
  }, [screen]);

  return (
    <>
      {isWizard ? (
        <header className="flex justify-end px-page-edge pt-3">
          <CloseWizard />
        </header>
      ) : (
        <Header isWide={screen === "report"} />
      )}
      <main
        className={cn(
          "mx-auto px-page-edge pb-section",
          isWizard ? "max-w-form pt-4" : "pt-section",
          screen === "home" && "max-w-content",
          screen === "report" && "max-w-report",
        )}
      >
        <SessionNotices
          notices={notices}
          onDismiss={(notice) => {
            dismissNotice(notice);
            titleRef.current?.focus();
          }}
        />
        {screen === "home" && <HomePage titleRef={titleRef} />}
        {isWizard && <WizardPage step={screen} titleRef={titleRef} />}
        {screen === "report" && <ReportPage titleRef={titleRef} />}
      </main>
    </>
  );
}
