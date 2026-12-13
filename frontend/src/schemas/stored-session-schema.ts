import { z } from "zod";

import { SESSION_FORMAT_VERSION } from "@/constants/storage-keys";
import { WIZARD_STEPS } from "@/constants/wizard-steps";
import { allInputsSchema } from "@/schemas/input-schemas";

/**
 * Checks only the structure. Text that is not a valid input is normal, because the session is stored as
 * typed. Home is missing from the screens, because it has no session.
 */
export const storedSessionSchema = z.strictObject({
  version: z.literal(SESSION_FORMAT_VERSION),
  session: z
    .strictObject({
      screen: z.enum([...WIZARD_STEPS, "report"]),
      isOpenedFromReport: z.boolean(),
      inputs: z.record(allInputsSchema.keyof(), z.string()),
      simulatedOffer: z.string().optional(),
    })
    // JSON leaves out undefined values. This makes an untouched simulated offer explicit again.
    .transform((session) => ({
      ...session,
      simulatedOffer: session.simulatedOffer,
    })),
});
