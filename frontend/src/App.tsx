import { useEffect, useRef } from "react";

import { Header } from "@/components/layout/Header";
import { SessionNotices } from "@/components/layout/SessionNotices";
import { CloseWizard } from "@/components/wizard/CloseWizard";
import { WIZARD_STEP_NAMES } from "@/constants/wizard-steps";
import { cn } from "@/helpers/class-names";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import { HomePage } from "@/pages/HomePage";
import { WizardPage } from "@/pages/WizardPage";

export function App() {
  const { session, notices } = useSession();
  const { dismissNotice } = useSessionDispatch();
  const titleRef = useRef<HTMLHeadingElement>(null);
  // T010 adds the report. Nothing can open it before that.
  const screen = session.screen === "report" ? "step-3" : session.screen;
  const previousScreen = useRef(screen);

  useEffect(() => {
    document.title =
      screen === "home"
        ? "RateCraft"
        : `${WIZARD_STEP_NAMES[screen]} – RateCraft`;

    // Not when RateCraft opens, because the user has not moved anywhere yet.
    if (previousScreen.current !== screen) {
      previousScreen.current = screen;
      titleRef.current?.focus({ preventScroll: true });
      document.documentElement.scrollTop = 0;
    }
  }, [screen]);

  return (
    <>
      {screen === "home" ? (
        <Header />
      ) : (
        <header className="flex justify-end px-page-edge pt-3">
          <CloseWizard />
        </header>
      )}
      <main
        className={cn(
          "mx-auto px-page-edge pb-section",
          screen === "home" ? "max-w-content pt-section" : "max-w-form pt-4",
        )}
      >
        <SessionNotices
          notices={notices}
          onDismiss={(notice) => {
            dismissNotice(notice);
            titleRef.current?.focus();
          }}
        />
        {screen === "home" ? (
          <HomePage titleRef={titleRef} />
        ) : (
          <WizardPage step={screen} titleRef={titleRef} />
        )}
      </main>
    </>
  );
}
