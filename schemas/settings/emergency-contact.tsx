import { z } from "zod";

// Regex to validate Nigerian phone numbers
const nigerianPhoneRegex = /^(0|\+?234)(7|8|9)(0|1)\d{8}$/;

export const EmergencyContactSchema = z.object({
  firstName: z
    .string()
    .min(3, { message: "First Name must be at least 3 characters long." })
    .max(50, { message: "First Name cannot exceed 50 characters." })
    .optional()
    .or(z.literal("")),
  lastName: z
    .string()
    .min(3, { message: "Last Name must be at least 3 characters long." })
    .max(50, { message: "Last Name cannot exceed 50 characters." })
    .optional()
    .or(z.literal("")),
  relationship: z
    .string()
    .min(3, { message: "Relationship length must be at least 3 characters long." })
    .max(50, { message: "Relationship length cannot exceed 50 characters." })
    .optional()
    .or(z.literal("")),

  email: z
    .string()
    .email({ message: "Please enter a valid email address." })
    .optional()
    .or(z.literal("")),

  phone: z
    .string()
    .min(11, { message: "Phone number must be at least 11 digits." })
    .max(14, { message: "Phone number cannot exceed 14 digits." })
    .regex(nigerianPhoneRegex, {
      message: "Please enter a valid Nigerian phone number.",
    })
    .optional()
    .or(z.literal("")),
});
