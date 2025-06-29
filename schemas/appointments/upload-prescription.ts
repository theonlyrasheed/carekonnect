import { z } from "zod";

export const UploadPrescriptionSchema = z.object({
  medicationName: z
    .string()
    .min(2, { message: "Medication must be at least 2 characters long." }),

  dosage: z
    .string()
    .min(1, { message: "Dosage must be at least 1 character long." }),

  refillDetail: z.string().min(1, {
    message: "Refill detail must be at least 1 character long.",
  }),
});
