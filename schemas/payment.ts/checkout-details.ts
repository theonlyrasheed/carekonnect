import { PASSWORD_REGEX, EMAIL_REGEX } from "@/constants/Regex";

const checkoutDetailsValidationSchema = {
    name: {
        required: "Your name is required",
        minLength: {
            value: 3,
            message: 'Name should be at least 3 characters long'
        }
    },
    phonenumber: {
        required: "Your phonenumber is required",
        minLength: {
            value: 11,
            message: 'Phonenumber should be 11 digits long'
        },
        maxLength: {
            value: 11,
            message: 'Phonenumber should be 11 digits long'
        },
    },
    address: {
        required: "Address is required",
        minLength: {
            value: 3,
            message: 'Address should be at least 3 characters long'
        },
    },
}

export const logisticsCompanyValidationSchema = {
    
    logistics_company: {
        required: "Logistics company is required",
        minLength: {
            value: 3,
            message: 'Logistics should be at least 3 characters long'
        },
    }
}

export default checkoutDetailsValidationSchema;