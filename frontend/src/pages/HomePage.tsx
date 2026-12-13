import { Calculator, Clock, Handshake, ShieldCheck } from "lucide-react";
import type { Ref } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";

const BENEFITS = [
  {
    Icon: Clock,
    title: "Find your hourly rate",
    text: "See what to charge so that your income goal and business expenses are covered.",
  },
  {
    Icon: Calculator,
    title: "Price a project",
    text: "Turn hours, expenses, and uncertainty into a price that you can explain.",
  },
  {
    Icon: Handshake,
    title: "Judge an offer",
    text: "See what you would really earn, and whether to accept, negotiate, or reject.",
  },
];

export function HomePage({ titleRef }: { titleRef: Ref<HTMLHeadingElement> }) {
  const { dispatch } = useSessionDispatch();

  return (
    <div className="flex flex-col items-start gap-section">
      <div className="flex flex-col items-start gap-4">
        <h1 ref={titleRef} tabIndex={-1} className="max-w-form text-display">
          Know what your work should cost
        </h1>
        <p className="max-w-text">
          RateCraft helps freelancers set a rate, price a project, and decide
          about an offer, in three short steps. All amounts are in US dollars
          and before taxes.
        </p>
        <Button
          onClick={() => dispatch({ type: "started" })}
          className="w-full sm:w-auto"
        >
          Start calculating
        </Button>
      </div>

      <ul role="list" className="grid grid-cols-1 gap-card sm:grid-cols-3">
        {BENEFITS.map(({ Icon, title, text }) => (
          <li key={title} className="flex">
            <Card className="flex-1">
              <Icon
                aria-hidden="true"
                className="mb-2 size-icon-status text-primary"
              />
              <h2 className="text-card-title">{title}</h2>
              <p className="mt-1">{text}</p>
            </Card>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-2">
        <ShieldCheck
          aria-hidden="true"
          className="size-icon-status shrink-0 text-primary"
        />
        <div className="max-w-text">
          <h2 className="text-card-title">Your figures stay private</h2>
          <p>
            Everything is processed on your device and is not sent anywhere.
            Your figures are not saved permanently, and you do not need an
            account.
          </p>
        </div>
      </div>
    </div>
  );
}
