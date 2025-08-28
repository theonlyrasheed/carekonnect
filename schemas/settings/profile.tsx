import { z } from "zod";

export const ProfileUpdateSchema = z.object({
  firstName: z
    .string()
    .min(3, { message: "First name must be at least 3 characters" })
    .optional()
    .or(z.literal("")),
  lastName: z
    .string()
    .min(3, { message: "Last name must be at least 3 characters" })
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .email({ message: "Invalid email address" })
    .optional()
    .or(z.literal("")),
  phoneNumber: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || val.length === 11, {
      message: "Phone number must be exactly 11 digits",
    }),
  address: z
    .string()
    .min(3, { message: "Address must be at least 3 characters" })
    .optional()
    .or(z.literal("")),
  dob: z.string().min(3, { message: "Select your birthday" }),
  gender: z.string().min(3, { message: "Pick a gender" }),
  // Professional details (doctors)
  specialization: z.string().optional().or(z.literal("")),
  qualification: z.string().optional().or(z.literal("")),
  experience: z.string().optional().or(z.literal("")),
});
