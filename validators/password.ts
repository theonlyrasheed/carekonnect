import { z } from "zod";

export const passwordInitialValues = {
  password: "",
  confirmPassword: "",
};

export const passwordRequirements = [
  "Contains at least 8 characters",
  "Contains at least one capital and lower case letter",
  "Contains at least one number",
    "Contains at least one non alphanumeric character."
];

export const passwordRegexSchema = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
export const passwordSchema = z.string().regex(
  passwordRegexSchema,
  "Password must meet the criteria",
);

export function validatePassword(password: string) {
  const errors = [];
  // Check if the password has at least 8 characters
  if (password.length < 8) {
    errors.push(0);
  }

  // Check if the password contains at least one capital and one lowercase letter
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    errors.push(1);
  }

  // Check if the password contains at least one number
  if (!/\d/.test(password)) {
    errors.push(2);
  }

  // check if password contains at least one special character
  const specialCharactersRegex = /[!@#$%^&*()_+[\]{};:,.<>?]/;
  if (!specialCharactersRegex.test(password)) {
    errors.push(3);
  }

  // If all conditions are met, the password is valid
  return errors;
}
