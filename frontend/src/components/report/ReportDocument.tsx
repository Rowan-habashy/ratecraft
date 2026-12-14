import type { ReactNode, Ref } from "react";

import { ComparisonChart } from "@/components/report/ComparisonChart";
import { CompositionChart } from "@/components/report/CompositionChart";
import { EarningsBreakdown } from "@/components/report/EarningsBreakdown";
import { EarningsChart } from "@/components/report/EarningsChart";
import { LowPriceWarning } from "@/components/report/LowPriceWarning";
import { LowRateWarning } from "@/components/report/LowRateWarning";
import { OfferComparison } from "@/components/report/OfferComparison";
import { PriceBreakdown } from "@/components/report/PriceBreakdown";
import { RateBreakdown } from "@/components/report/RateBreakdown";
import { Recommendation } from "@/components/report/Recommendation";
import { ReportHeader } from "@/components/report/ReportHeader";
import { ReportInputs } from "@/components/report/ReportInputs";
import { ReportSection } from "@/components/report/ReportSection";
import { SummaryCards } from "@/components/report/SummaryCards";
import { TargetAchievement } from "@/components/report/TargetAchievement";
import { SimulationCharts } from "@/components/simulator/SimulationCharts";
import { SimulationResults } from "@/components/simulator/SimulationResults";
import { PDF_CONTENT_WIDTH_REM } from "@/constants/pdf-layout";
import type { ReportCharts } from "@/helpers/chart-data";
import type {
  LowRate,
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

export interface ReportContent {
  inputs: PricingInputs;
  pricing: PricingResults;
  lowRate: LowRate | undefined;
  /** Undefined in a pricing-only report. */
  original: OfferEvaluation | undefined;
  /** Undefined while no simulation is active. */
  simulation: OfferEvaluation | undefined;
  charts: ReportCharts;
}

interface ReportDocumentProps {
  ref: Ref<HTMLDivElement>;
  report: ReportContent;
  creationDate: Date;
}

/** Two sections beside each other. The width of the PDF is fixed, so this does not depend on the screen. */
function SectionPair({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-card">{children}</div>;
}

/**
 * The export version of the report: off screen, at a fixed width, always Light, and without controls.
 * Each child is one block of the PDF, which is never split across pages.
 */
export function ReportDocument({
  ref,
  report,
  creationDate,
}: ReportDocumentProps) {
  const { inputs, pricing, lowRate, original, simulation, charts } = report;
  const hourlyRate = (
    <ReportSection title="Hourly rate">
      <RateBreakdown pricing={pricing} />
      {lowRate && <LowRateWarning lowRate={lowRate} />}
    </ReportSection>
  );

  return (
    <div
      ref={ref}
      data-theme="light"
      data-pdf
      inert
      className="absolute top-0 bg-surface"
      style={{
        width: `${PDF_CONTENT_WIDTH_REM}rem`,
        left: `${-2 * PDF_CONTENT_WIDTH_REM}rem`,
      }}
    >
      <div className="flex flex-col gap-4">
        <p className="text-section-title text-primary">RateCraft</p>
        <ReportHeader creationDate={creationDate} />
      </div>
      <ReportSection title="Summary">
        <SummaryCards pricing={pricing} evaluation={original} />
      </ReportSection>
      {original && (
        <ReportSection title="Recommendation">
          <Recommendation evaluation={original} pricing={pricing} />
        </ReportSection>
      )}
      <SectionPair>
        <ReportSection title="Project price">
          <PriceBreakdown inputs={inputs} pricing={pricing} />
          <CompositionChart parts={charts.composition} pricing={pricing} />
          {pricing.isPriceBelowMinimumOffer && (
            <LowPriceWarning pricing={pricing} />
          )}
        </ReportSection>
        <ReportSection
          title={
            original ? "Price, offer, and minimum" : "Price and minimum offer"
          }
        >
          <OfferComparison pricing={pricing} evaluation={original} />
          <ComparisonChart
            bars={charts.comparison}
            pricing={pricing}
            evaluation={original}
          />
        </ReportSection>
      </SectionPair>
      {original ? (
        <SectionPair>
          <ReportSection title="Earnings from this offer">
            <EarningsBreakdown inputs={inputs} results={original.results} />
            {charts.earnings && (
              <EarningsChart
                steps={charts.earnings}
                inputs={inputs}
                results={original.results}
              />
            )}
          </ReportSection>
          <div className="flex flex-col gap-section">
            <ReportSection title="Target achievement">
              <TargetAchievement pricing={pricing} results={original.results} />
            </ReportSection>
            {hourlyRate}
          </div>
        </SectionPair>
      ) : (
        hourlyRate
      )}
      {(original ?? simulation) && (
        <ReportSection title="Negotiation simulator">
          <SimulationCharts
            inputs={inputs}
            pricing={pricing}
            original={original}
            simulation={simulation}
          />
        </ReportSection>
      )}
      {/* A block of its own, because together they can be taller than a page. */}
      {simulation && (
        <SimulationResults
          inputs={inputs}
          pricing={pricing}
          original={original}
          simulation={simulation}
        />
      )}
      <ReportSection title="Your inputs">
        <ReportInputs inputs={inputs} offer={original?.results.offer} />
      </ReportSection>
    </div>
  );
}
