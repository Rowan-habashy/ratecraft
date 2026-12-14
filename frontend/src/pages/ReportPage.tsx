import { Pencil } from "lucide-react";
import { type Ref, useMemo, useState } from "react";

import { ComparisonChart } from "@/components/report/ComparisonChart";
import { CompositionChart } from "@/components/report/CompositionChart";
import { EarningsBreakdown } from "@/components/report/EarningsBreakdown";
import { EarningsChart } from "@/components/report/EarningsChart";
import { ExportButton } from "@/components/report/ExportButton";
import { ExportStatus } from "@/components/report/ExportStatus";
import { LowPriceWarning } from "@/components/report/LowPriceWarning";
import { LowRateWarning } from "@/components/report/LowRateWarning";
import { OfferComparison } from "@/components/report/OfferComparison";
import { PriceBreakdown } from "@/components/report/PriceBreakdown";
import { RateBreakdown } from "@/components/report/RateBreakdown";
import { Recommendation } from "@/components/report/Recommendation";
import {
  type ReportContent,
  ReportDocument,
} from "@/components/report/ReportDocument";
import { ReportHeader } from "@/components/report/ReportHeader";
import { ReportInputs } from "@/components/report/ReportInputs";
import { ReportSection } from "@/components/report/ReportSection";
import { StartOver } from "@/components/report/StartOver";
import { SummaryCards } from "@/components/report/SummaryCards";
import { TargetAchievement } from "@/components/report/TargetAchievement";
import { Simulator } from "@/components/simulator/Simulator";
import { Button } from "@/components/ui/button";
import { createReportCharts } from "@/helpers/chart-data";
import { cn } from "@/helpers/class-names";
import { useFinancialResults } from "@/hooks/useFinancialResults";
import { usePdfExport } from "@/hooks/usePdfExport";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import type { WizardStep } from "@/types/session";

interface ReportPageProps {
  titleRef: Ref<HTMLHeadingElement>;
}

export function ReportPage({ titleRef }: ReportPageProps) {
  const { dispatch } = useSessionDispatch();
  const {
    pricingInputs,
    pricing,
    lowRate,
    originalOffer: evaluation,
    simulatedOffer: simulation,
  } = useFinancialResults();
  const { content, contentRef, outcome, startExport } =
    usePdfExport<ReportContent>();
  const isExporting = content !== undefined;
  // The date is never stored. It is the day on which the report is shown (OQ-29).
  const [creationDate] = useState(() => new Date());

  // The charts get new data only when the results change, not whenever the page is rendered.
  const charts = useMemo(
    () =>
      pricingInputs &&
      pricing &&
      createReportCharts(pricingInputs, pricing, evaluation),
    [pricingInputs, pricing, evaluation],
  );

  function editStep(step: WizardStep) {
    dispatch({ type: "edit-opened", step });
  }

  // The report opens only with valid inputs, so this is here for the types.
  if (!pricingInputs || !pricing || !charts) {
    return null;
  }

  return (
    <div className="flex flex-col gap-section">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-start gap-4 lg:flex-row lg:justify-between">
          <ReportHeader titleRef={titleRef} creationDate={creationDate} />
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0 sm:flex-row">
            <ExportButton
              isExporting={isExporting}
              onExport={() =>
                startExport({
                  inputs: pricingInputs,
                  pricing,
                  lowRate,
                  original: evaluation,
                  simulation,
                  charts,
                })
              }
            />
            <Button variant="secondary" onClick={() => editStep("step-1")}>
              <Pencil aria-hidden="true" className="size-icon" />
              Edit inputs
            </Button>
            <StartOver />
          </div>
        </div>
        <ExportStatus isExporting={isExporting} outcome={outcome} />
      </div>
      <ReportSection title="Summary">
        <SummaryCards pricing={pricing} evaluation={evaluation} />
      </ReportSection>
      {evaluation && (
        <ReportSection title="Recommendation">
          <Recommendation evaluation={evaluation} pricing={pricing} />
        </ReportSection>
      )}
      <div className="grid grid-cols-1 gap-x-card gap-y-section lg:grid-cols-2">
        <ReportSection title="Project price">
          <PriceBreakdown inputs={pricingInputs} pricing={pricing} />
          <CompositionChart parts={charts.composition} pricing={pricing} />
          {pricing.isPriceBelowMinimumOffer && (
            <LowPriceWarning pricing={pricing} />
          )}
        </ReportSection>
        <ReportSection
          title={
            evaluation ? "Price, offer, and minimum" : "Price and minimum offer"
          }
        >
          <OfferComparison pricing={pricing} evaluation={evaluation} />
          <ComparisonChart
            bars={charts.comparison}
            pricing={pricing}
            evaluation={evaluation}
          />
        </ReportSection>
        {evaluation && (
          <ReportSection title="Earnings from this offer">
            <EarningsBreakdown
              inputs={pricingInputs}
              results={evaluation.results}
            />
            {charts.earnings && (
              <EarningsChart
                steps={charts.earnings}
                inputs={pricingInputs}
                results={evaluation.results}
              />
            )}
          </ReportSection>
        )}
        {/* Without an offer, the hourly rate has the row for itself. */}
        <div
          className={cn(
            "flex flex-col gap-section",
            !evaluation && "lg:col-span-2",
          )}
        >
          {evaluation && (
            <ReportSection title="Target achievement">
              <TargetAchievement
                pricing={pricing}
                results={evaluation.results}
              />
            </ReportSection>
          )}
          <ReportSection title="Hourly rate">
            <RateBreakdown pricing={pricing} />
            {lowRate && <LowRateWarning lowRate={lowRate} />}
          </ReportSection>
        </div>
      </div>
      <ReportSection title="Negotiation simulator">
        <Simulator
          inputs={pricingInputs}
          pricing={pricing}
          original={evaluation}
          simulation={simulation}
        />
      </ReportSection>
      <ReportSection title="Your inputs">
        <ReportInputs
          inputs={pricingInputs}
          offer={evaluation?.results.offer}
          onEdit={editStep}
        />
      </ReportSection>
      {content && <ReportDocument ref={contentRef} {...content} />}
    </div>
  );
}
