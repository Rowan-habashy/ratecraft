import type { ReactNode } from "react";

import { Message } from "@/components/ui/message";
import { LOW_RATE_TITLE } from "@/constants/warning-titles";
import { formatMoney } from "@/helpers/formatting";
import type { LowRate } from "@/types/financial";

interface LowRateWarningProps {
  lowRate: LowRate;
  /** A further sentence that only applies in one place. */
  children?: ReactNode;
}

export function LowRateWarning({ lowRate, children }: LowRateWarningProps) {
  return (
    <Message variant="warning" title={LOW_RATE_TITLE} isAnnounced={false}>
      <p>
        Customers pay you {formatMoney(lowRate.existingRate)} per hour. You need
        at least {formatMoney(lowRate.minimumHourlyRate)} to meet your target.{" "}
        {children}
      </p>
    </Message>
  );
}
