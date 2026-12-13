import { useSession } from "@/hooks/useSession";
import { validateField } from "@/schemas/input-schemas";

interface SimulatedOfferField {
  text: string;
  error: string | undefined;
}

/** The content of the simulator field. An untouched field shows the original offer, and an emptied one stays empty. */
export function useSimulatedOffer(): SimulatedOfferField {
  const { inputs, simulatedOffer } = useSession().session;
  const text = simulatedOffer ?? inputs.offer;
  const validation = validateField("offer", text);

  return { text, error: validation.isValid ? undefined : validation.message };
}
