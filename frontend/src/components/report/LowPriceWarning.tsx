import { InlineAmount } from "@/components/report/InlineAmount";
import { Message } from "@/components/ui/message";
import { LOW_PRICE_TITLE } from "@/constants/warning-titles";
import { formatMoney } from "@/helpers/formatting";
import type { PricingResults } from "@/types/financial";

export function LowPriceWarning({ pricing }: { pricing: PricingResults }) {
  return (
    <Message variant="warning" title={LOW_PRICE_TITLE} isAnnounced={false}>
      <p>
        The estimated price is{" "}
        <InlineAmount>
          {formatMoney(pricing.estimatedProjectPrice)}
        </InlineAmount>
        , but you need at least{" "}
        <InlineAmount>
          {formatMoney(pricing.minimumAcceptableOffer)}
        </InlineAmount>{" "}
        to meet your target.
      </p>
    </Message>
  );
}
