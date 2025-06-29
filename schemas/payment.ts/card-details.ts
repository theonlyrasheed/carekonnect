import { z } from "zod";

export const CardDetailsSchema = z.object({
  cardNumber: z
    .string()
    .min(16, { message: "Card number must be exactly 16 digits long." })
    .max(16, { message: "Card number must be exactly 16 digits long." })
    .regex(/^\d{16}$/, { message: "Card number must only contain digits." }),

  expiryDate: z
    .string()
    .length(5, {
      message: "Expiry date must be in MM/YY format (5 characters).",
    })
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, {
      message: "Invalid expiry date format. Use MM/YY.",
    }),

  cvv: z
    .string()
    .length(3, { message: "CVV must be exactly 3 digits long." })
    .regex(/^\d{3}$/, { message: "CVV must only contain digits." }),

  cardName: z
    .string()
    .min(1, { message: "Cardholder name cannot be empty." })
    .regex(/^[a-zA-Z\s]+$/, {
      message: "Cardholder name must only contain letters and spaces.",
    }),
});
