import { Message } from "@/components/ui/message";
import { LOW_PRICE_TITLE } from "@/constants/warning-titles";
import { formatMoney } from "@/helpers/formatting";
import type { PricingResults } from "@/types/financial";

export function LowPriceWarning({ pricing }: { pricing: PricingResults }) {
  return (
    <Message variant="warning" title={LOW_PRICE_TITLE} isAnnounced={false}>
      <p>
        The estimated price is {formatMoney(pricing.estimatedProjectPrice)}, but
        you need at least {formatMoney(pricing.minimumAcceptableOffer)} to meet
        your target.
      </p>
    </Message>
  );
}
