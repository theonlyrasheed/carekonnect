import { z } from "zod";

export const UpdateVitalsSchema = z.object({
  // systolicBp: z
  //   .string()
  //   .regex(
  //     /^\d{2,3}\/\d{2,3}$/,
  //     "Invalid systolic blood pressure (e.g., 120/80)"
  //   )
  //   .optional(),
  // diastolicBp: z
  //   .string()
  //   .regex(
  //     /^\d{2,3}\/\d{2,3}$/,
  //     "Invalid diastolic blood pressure (e.g., 120/80)"
  //   )
  //   .optional(),
  systolicBp: z
    .string()
    .regex(/^\d+$/, "Systlic blood pressure must be numeric")
    .optional()
    .or(z.literal("")),
  diastolicBp: z
    .string()
    .regex(/^\d+$/, "Diastolic blood pressure must be numeric")
    .optional()
    .or(z.literal("")),
  heartRate: z
    .string()
    .regex(/^\d+$/, "Heart rate must be numeric")
    .optional()
    .or(z.literal("")),
  weight: z
    .string()
    .regex(/^\d+$/, "Weight must be numeric")
    .optional()
    .or(z.literal("")),
  weightUnit: z
    .string()
    .optional()
    .or(z.literal("")),
  height: z
    .string()
    // .regex(/^\d+$/, "Height must be numeric")
    .optional()
    .or(z.literal("")),
  heightUnit: z
    .string()
    .optional()
    .or(z.literal("")),
  temperature: z
    .string()
    .regex(/^\d+(\.\d+)?$/, "Invalid temperature format (e.g., 37.5)")
    .optional()
    .or(z.literal("")),
});
