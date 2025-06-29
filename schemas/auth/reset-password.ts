import { PASSWORD_REGEX } from "@/constants/Regex";

const resetPasswordValidationSchema = {
    otp: {
        required: "OTP is required",
        minLength: {
            value: 4,
            message: "OTP should be at least 4 numbers"
        },
        maxLength: {
            value: 4,
            message: "OTP should be at most 4 numbers"
        },
    },
    newPassword: {
        required: "Password is required",
        pattern: {
            value: PASSWORD_REGEX,
            message: "Must be at least 8 characters long with 1 uppercase and 1 lowercase letter"
        }
    },
    confirmPassword: {
        required: "Confirm password field is required",
        validate: (value: string, formValues: { newPassword: string }) => 
            value === formValues.newPassword || "Passwords do not match",
    }
}

export default resetPasswordValidationSchema;