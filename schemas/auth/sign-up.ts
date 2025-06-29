import { PASSWORD_REGEX, EMAIL_REGEX } from "@/constants/Regex";

const signUpValidationSchema = {
    firstName: {
        required: "Your first name is required",
        minLength: {
            value: 3,
            message: 'First name should be at least 3 characters long'
        }
    },
    lastName: {
        required: "Your last name is required",
        minLength: {
            value: 3,
            message: 'Last name should be at least 3 characters long'
        }
    },
    email: {
        required: "Email is required",
        pattern: {
            value: EMAIL_REGEX,
            message: 'Invalid email address'
        }
    },
    password: {
        required: "Password is required",
        pattern: {
            value: PASSWORD_REGEX,
            message: "Must be at least 8 characters long with 1 uppercase, 1 lowercase letter and 1 number"
        }
    },

    gender: {
        required: "Please select a gender"
    },

    dob: {
        required: "Your date of birth is required"
    },
}

export default signUpValidationSchema;