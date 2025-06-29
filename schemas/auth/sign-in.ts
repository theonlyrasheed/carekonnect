import { PASSWORD_REGEX, EMAIL_REGEX } from "@/constants/Regex";

const signInValidationSchema: any = {
  email: {
    required: "Email is required",
    pattern: {
      value: EMAIL_REGEX,
      message: "Invalid email address",
    },
  },
  password: {
    required: "Password is required",
    pattern: {
      // value: PASSWORD_REGEX,
      message:
        "Must be at least 8 characters long with 1 uppercase and 1 lowercase letter",
    },
    minLength: {
      value: 8,
      message: "Password must be at least 8 characters long",
    },
  },
};

export default signInValidationSchema;
