import type { ReactNode, Ref } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PDF_CONTENT_WIDTH } from "@/constants/pdf-layout";

// Fictional figures. They show styles and lengths, not correct calculations.
const SUMMARY = [
  { label: "Estimated project price", amount: "$4,200.00" },
  { label: "Customer offer", amount: "$3,000.00" },
  { label: "Minimum acceptable offer", amount: "$3,600.00" },
  { label: "Largest possible price", amount: "$80,002,000,000.00" },
];

const BREAKDOWN = [
  { label: "Labor", amount: "$3,500.00" },
  { label: "Contingency", amount: "$350.00" },
  { label: "Project expenses", amount: "$350.00" },
  { label: "Platform commission", amount: "−$300.00" },
  { label: "Net earnings", amount: "−$20.00" },
];

const COMPARISON = [
  {
    name: "Estimated price",
    value: 4200,
    amount: "$4,200.00",
    color: "var(--muted-foreground)",
  },
  {
    name: "Customer offer",
    value: 3000,
    amount: "$3,000.00",
    color: "var(--primary)",
  },
  {
    name: "Minimum offer",
    value: 3600,
    amount: "$3,600.00",
    color: "var(--muted-foreground)",
  },
];

const CARD_PADDING = 24;
const CARD_EDGE = 1;
const CHART_WIDTH = PDF_CONTENT_WIDTH - 2 * (CARD_PADDING + CARD_EDGE);

function Block({ children }: { children: ReactNode }) {
  return <div data-pdf-block>{children}</div>;
}

function SummaryCards() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {SUMMARY.map(({ label, amount }) => (
        <Card key={label} className="shadow-none">
          <p className="text-small text-muted-foreground">{label}</p>
          <p className="text-key-amount tabular-nums">{amount}</p>
        </Card>
      ))}
    </div>
  );
}

function BreakdownTable({ title }: { title: string }) {
  return (
    <Card className="shadow-none">
      <h2 className="text-card-title">{title}</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b border-border text-label text-muted-foreground">
            <th className="py-2 text-left">Part</th>
            <th className="py-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {BREAKDOWN.map(({ label, amount }) => (
            <tr key={label} className="border-b border-border">
              <td className="py-2">{label}</td>
              <td className="py-2 text-right tabular-nums">{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function ComparisonChart() {
  return (
    <Card className="shadow-none">
      <h2 className="text-card-title">Price and offer comparison</h2>
      <BarChart
        layout="vertical"
        width={CHART_WIDTH}
        height={220}
        data={COMPARISON}
        margin={{ top: 16, right: 96, bottom: 0, left: 0 }}
      >
        <CartesianGrid horizontal={false} stroke="var(--border)" />
        <XAxis type="number" stroke="var(--muted-foreground)" />
        <YAxis
          type="category"
          dataKey="name"
          width={136}
          stroke="var(--foreground)"
        />
        <Bar
          dataKey="value"
          barSize={24}
          radius={[0, 4, 4, 0]}
          isAnimationActive={false}
        >
          {COMPARISON.map(({ name, color }) => (
            <Cell key={name} fill={color} />
          ))}
          <LabelList
            dataKey="amount"
            position="right"
            fill="var(--foreground)"
          />
        </Bar>
      </BarChart>
    </Card>
  );
}

function SimulatedCard() {
  return (
    <Card className="border-dashed border-information bg-information-tint shadow-none">
      <Badge variant="information">Simulated</Badge>
      <p className="text-small text-muted-foreground">Customer offer</p>
      <p className="text-key-amount tabular-nums">$2,400.00</p>
    </Card>
  );
}

function RecommendationCard() {
  return (
    <Card className="flex flex-col items-start gap-2 shadow-none">
      <div className="flex gap-2">
        <Badge variant="success">Consider accepting</Badge>
        <Badge variant="warning">Negotiate</Badge>
        <Badge variant="error">Consider rejecting</Badge>
      </div>
      <p>
        The customer offer is $600.00 below the minimum acceptable offer. This
        longer sentence shows how text continues on a second line at the fixed
        width of the PDF.
      </p>
    </Card>
  );
}

/** Stands in for the export version of the report: outside the visible page, at a fixed width, always Light. */
export function SampleReport({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-theme="light"
      inert
      className="absolute top-0 -left-[10000px] bg-surface"
      style={{ width: PDF_CONTENT_WIDTH }}
    >
      <Block>
        <p className="text-section-title text-primary">RateCraft</p>
        <h1 className="text-page-title">Sample report</h1>
      </Block>
      <Block>
        <SummaryCards />
      </Block>
      <Block>
        <RecommendationCard />
      </Block>
      <Block>
        <BreakdownTable title="Price breakdown" />
      </Block>
      <Block>
        <ComparisonChart />
      </Block>
      <Block>
        <SimulatedCard />
      </Block>
      <Block>
        <BreakdownTable title="Earnings breakdown" />
      </Block>
      <Block>
        <BreakdownTable title="Simulated earnings breakdown" />
      </Block>
      <Block>
        <ComparisonChart />
      </Block>
      <Block>
        <SimulatedCard />
      </Block>
    </div>
  );
}
