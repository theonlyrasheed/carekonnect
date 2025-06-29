import { z } from "zod";

export const HMOProviderSchema = z.object({
  provider: z.string().min(3),
  // membershipID: z.string(),
  policyNumber: z.string(),
  // planName: z.string(),
  dateOfBirth: z.string(),
  phoneNumber: z.string(),
});
