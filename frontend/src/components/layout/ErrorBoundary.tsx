import { Component, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { DiscardDialog } from "@/components/ui/discard-dialog";

interface ErrorBoundaryProps {
  /** Removes the stored session. The session itself cannot be reached after an error. */
  onStartOver: () => void;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** A class, because React offers no other way to catch rendering errors (OQ-27). */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="mx-auto max-w-form px-page-edge py-section">
        <div role="alert" className="flex flex-col items-start gap-4">
          <h1 className="text-page-title">Something went wrong</h1>
          <p>
            RateCraft had an unexpected problem and cannot continue. Reload the
            page to try again. If the problem comes back, start over.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => window.location.reload()}>
              Reload page
            </Button>
            <DiscardDialog
              trigger={<Button variant="secondary">Start over</Button>}
              title="Start over?"
              loss="Everything you entered will be discarded."
              declineLabel="Keep my inputs"
              onDiscard={() => {
                this.props.onStartOver();
                window.location.reload();
              }}
            />
          </div>
        </div>
      </main>
    );
  }
}
