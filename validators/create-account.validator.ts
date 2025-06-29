import { z } from "zod";

export const SignupSchema = z.object({
  first_name: z.string({ message: "Your first name is required" }),
  last_name: z.string({ message: "Your surname is required" }),
  email: z.string().email("Enter a valid email address"),
  phone_number: z
    .string({ message: "Enter a valid phone number" })
    .regex(/^(?:\+234|234|0)\d{10}$/, "Enter a valid phone number"),

  password: z
    .string({ message: "Password is not valid." })
    .min(8, "Password must be at least 8 characters"),
});

export const SignupSchemaDefault = {
  email: "",
  first_name: "",
  last_name: "",
  phone_number: "",
  password: "",
};
