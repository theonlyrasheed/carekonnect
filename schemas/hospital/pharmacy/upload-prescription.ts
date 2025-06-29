
const uploadPrescriptionSchema = {
    medication_name: {
        required: "Medication name is required",
        minLength: {
            value: 3,
            message: 'Medication name should be at least 3 characters long'
        }
    },
    dosage_schedule: {
        required: "Dosage schedule is required",
        minLength: {
            value: 3,
            message: 'Dosage schedule should be at least 3 characters long'
        }
    },
    refill_details: {
        required: "Refill details is required",
        minLength: {
            value: 3,
            message: 'Refill details should be at least 3 characters long'
        }
    },
}

export default uploadPrescriptionSchema