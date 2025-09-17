const ApplicationRoutes = {
  ONBOARDING: {
    LOCATION_PERMISSION: "/(onboarding)/LocationPermission",
    ADDRESS: "/Address",
    SUCCESS: "/(onboarding)/Success",
    MAIN: "/",
  },
  AUTH: {
    SIGNUP: "/SignUp",
    SIGNIN: "/SignIn",
    CONFIRM_EMAIL: "/ConfirmEmail",
    SUCCESS: "/Success",
    LOGOUT: "/settings/logout",
    ACCOUNT_RECOVERY: {
      FORGOT_PASSWORD: "/ForgotPassword",
      RESET_PASSWORD: "/ResetPassword",
      SUCCESS: "AccountRecoverySuccess",
    },
  },
  TABS: {
    ACCOUNT: "/(tabs)/home/settings",
    HOME: "/(tabs)/home",
    APPOINTMENTS: {
      INDEX: "/(tabs)/appointments",
      APPOINTMENT_DETAILS: "/(tabs)/appointments/[id]",
      REVIEW_SUCCESS: "appointments/review-success",
      CALL: "/(tabs)/appointments/call",
      CREATE: "/(tabs)/appointments/time-availabilities",
      // CALENDAR: "/(tabs)/appointments/time-availabilities/calendar",
      CONSULTATION: "/consultation/[id]",
      TIME_AVAILABILITY: {
        SUCCESSFUL:
          "/(tabs)/appointments/time-availabilities/created-successfully",
      },
    },
  },
  SETTINGS: {
    INDEX: "/(tabs)/home/settings",
    PROFILE: "/(tabs)/home/settings/account/profile",
    MANAGE_SETTINGS: "/(tabs)/home/settings/security/manage-settings",
    PRESCRIPTION_HISTORY: "/(tabs)/home/settings/history/prescription",
    LAB_HISTORY: "/(tabs)/home/settings/history/lab",
    CHANGE_PASSWORD: "/(tabs)/home/settings/security/change-password",
    HMO_PROVIDER: "/(tabs)/home/settings/account/hmo-provider",
    EMERGENCY_CONTACT: "/(tabs)/home/settings/account/emergency-contact",
    DELETE_ACCOUNT: "/(tabs)/home/settings/delete-account",
    LAB_HISTORY_DETAILS: "/(tabs)/home/settings/history/lab/[id]",
    VITALS: "/(tabs)/home/settings/account/vitals",
    UPDATE_VITALS: "/(tabs)/home/settings/account/vitals/update",
    CHECK_APP_UPDATE: "/(tabs)/home/settings/account/check-update",
  },
  TWO_FACTOR: {
    SET: "/2fa",
    VERIFY: "/2fa/verify",
    GOOGLE: "/2fa/google",
    SUCCESS: "/2fa/success",
  },
  CART: {
    MEDICINE: "/cart/medicine",
    TEST: "/cart/test",
    CHECKOUT: {
      MEDICINE: {
        CHECKOUT_DETAILS: "/cart/medicine-checkout/checkout-details",
        ORDER_SUMMARY: "/cart/medicine-checkout/order-summary",
        PAYMENT_METHOD: "/cart/medicine-checkout/payment-method",
        ADD_CARD: "/cart/medicine-checkout/add-card",
        HMO_PAY: "/cart/medicine-checkout/hmo-pay",
        HMO_PAYMENT_SUCCESSFUL:
          "/cart/medicine-checkout/hmo-payment-successful",
        CONFIRM_PAYMENT_LOADING:
          "/cart/medicine-checkout/confirm-payment-loading",
        PAYMENT_SUCCESS_AND_DELIVERY_DETAILS:
          "/cart/medicine-checkout/payment-success-and-delivery-details",
        TRACK_ORDER: "/cart/medicine-checkout/track-order",
      },
      TEST: {
        PAYMENT_METHOD: "/cart/test-checkout/payment-method",
        ADD_CARD: "/cart/test-checkout/add-card",
        HMO_PAY: "/cart/test-checkout/hmo-pay",
        HMO_PAYMENT_SUCCESSFUL: "/cart/test-checkout/hmo-payment-successful",
        CONFIRM_PAYMENT_LOADING: "/cart/test-checkout/confirm-payment-loading",
        PAYMENT_SUCCESS: "/cart/test-checkout/payment-successful",
        TRACK_ORDER: "/cart/test-checkout/track-order",
      },
    },
  },
  NOTIFICATIONS: {
    INDEX: "/(tabs)/home/notifications",
  },
  PRESCRIPTIONS: {
    COMPLETED_PRESCRIPTIONS:
      "/(tabs)/appointments/prescriptions/[appointmentId]",
    MY_PRESCRIPTION: "/(tabs)/appointments/prescriptions/my-prescription",
    MY_PRESCRIPTIONS: "/(tabs)/appointments/prescriptions/my-prescriptions",
    PRESCRIPTIONS_TO_BUY:
      "/(tabs)/appointments/prescriptions/purchase-prescriptions",
    PRESCRIPTION_PHARMACIES:
      "/(tabs)/appointments/prescriptions/prescription-pharmacies",
    PHARMACY_DRUGS: "/(tabs)/appointments/prescriptions/pharmacy-drugs",
    UPLOAD_PRESCRIPTION:
      "/(tabs)/appointments/prescriptions/upload-prescription",
    CREATE: "/(tabs)/appointments/prescriptions/create",
  },
  LAB_TESTS: {
    COMPLETED_TESTS: "/(tabs)/appointments/lab-tests/[appointmentId]",
    LAB_TEST_DETAILS: "/(tabs)/appointments/lab-tests/test-details",
    LAB_TEST_RESULT: "/(tabs)/appointments/lab-tests/test-result",
    DOWNLOAD_SUCCESS: "/(tabs)/appointments/lab-tests/download-success",
    TESTS_TO_TAKE: "/(tabs)/appointments/lab-tests/lab-tests-to-take",
    LABS_OFFERING_A_TEST: "/(tabs)/appointments/lab-tests/labs-offering-test",
    SINGLE_LAB_TESTS: "/(tabs)/appointments/lab-tests/single-lab-tests",
    BOOK_TEST: "/(tabs)/appointments/lab-tests/book-test/[id]",
    BOOK_TEST_HOME_COLLECTION_OPTION:
      "/(tabs)/appointments/lab-tests/book-test-home-collection/[id]",
    TEST_APPOINTMENT_DETAILS:
      "/(tabs)/appointments/lab-tests/test-appointment-details",
    BOOK_LAB_APPOINTMENTS:
      "/(tabs)/appointments/lab-tests/book-lab-appointments/book-all-tests",
    SINGLE_LAB_APPOINTMENTS:
      "/(tabs)/appointments/lab-tests/book-lab-appointments/[singleTestAppointmentId]",
    GROUP_LAB_APPOINTMENTS:
      "/(tabs)/appointments/lab-tests/book-lab-appointments/[groupTestAppointmentDetailsId]",
    LAB_APPOINTMENTS_ORDER_SUMMARY:
      "/(tabs)/appointments/lab-tests/book-lab-appointments/order-summary",
    CHECKOUT: {
      PAYMENT_METHOD: "/(tabs)/appointments/lab-tests/payment-method",
      CHECKOUT_DETAILS: "/(tabs)/appointments/lab-tests/checkout-details",
      REVIEW_CHECKOUT_DETAILS:
        "/(tabs)/appointments/lab-tests/review-checkout-details",
      CONFIRM_PAYMENT:
        "/(tabs)/appointments/lab-tests/confirm-test-payment/[reference]",
      PAYMENT_SUCCESS: "/(tabs)/appointments/lab-tests/payment-success",
    },
    MAKE_PAYMENT: "/(tabs)/appointments/lab-tests/[id]/make-payment",
  },
  PHARMACIES: {
    SINGLE_DRUG_INFO: "/(tabs)/home/pharmacies//drugs/[id]",
    INDEX: "/(tabs)/home/pharmacies",
    PHARMACY_DETAILS: "/(tabs)/home/pharmacies/[id]",
    ALL_PHARMACIES: "/(tabs)/home/pharmacies/all",
    PHARMACY_INFO: "/(tabs)/home/pharmacies/info/[id]",
  },
  DOCTORS: {
    INDEX: "/(tabs)/home/doctors",
    SPECIALIZATIONS: "/(tabs)/home/doctors/specializations",
    DOCTOR_DETAILS: "/(tabs)/home/doctors/[id]",
    ALL_DOCTORS: "/(tabs)/home/doctors/all",
    PRE_APPOINTMENT: "/(tabs)/home/doctors/preappointment/[id]",
    MAKE_PAYMENT: "/(tabs)/appointments/[id]/payment/doctor",
  },
  PAYEMENTS: {
    INDEX: "/payments",
    ADD_CARD: "/payments/add-card",
    CONFIRM_PAYMENT_LOADING: "/payments/confirm-payment-loading",
    SUCCESS: "/payments/payment-successful",
    HMO_PAYMENT: "/payments/hmo-pay",
    HMO_PAYMENT_SUCCESS: "/payments/hmo-payment-successful",
    PAYMENT_SUCCESS_AND_DELIVERY_DETAILS:
      "/payments/payment-success-and-delivery-details",
    TRACK_ORDER: "/payments/track-order",
    VERIFY_PAYMENT: "/payments/verify-payment/[reference]",
    FAILED_PAYMENT: "/payments/payment-failed",
  },
  ORDERS: {
    INDEX: "/(tabs)/home/orders",
    ORDER_DETAILS: "/(tabs)/home/orders/[id]",
  },
  LABS: {
    INDEX: "/(tabs)/home/labs",
    LAB_DETAILS: "/(tabs)/home/labs/[id]",
  },
  SEARCH: {
    INDEX: "/search/[query]",
  },
  HOSPITALS: {
    INDEX: "/(tabs)/home/hospitals",
    SINGLE_HOSPITAL: "/(tabs)/home/hospitals/[hospitalId]",
    BOOK_HOSPITAL_APPOINTMENT: "/(tabs)/home/hospitals/bookHospitalAppointment",
    APPOINTMENT_DETAILS: "/(tabs)/home/hospitals/hospitalAppointmentDetails",
    PAYMENT: {
      PAYMENT_METHOD: "/(tabs)/home/hospitals/payment/payment-method",
      CARD_DETAILS: "/(tabs)/home/hospitals/payment/card-details",
      CONFIRM_PAYMENT: "/(tabs)/home/hospitals/payment/confirm-payment",
      CONFIRM_HMO_STATUS: "/(tabs)/home/hospitals/payment/confirm-hmo-status",
      PAY_VIA_HMO: "/(tabs)/home/hospitals/payment/pay-via-hmo",
      CONFIRM_HMO_PAYMENT: "/(tabs)/home/hospitals/payment/confirm-hmo-payment",
      PAYMENT_SUCCESS: "/(tabs)/home/hospitals/payment/payment-success",
    },
    EMERGENCY: {
      BOOK_EMERGENCY: "/(tabs)/home/hospitals/emergency",
      EMERGENCY_SUCCESS: "/(tabs)/home/hospitals/emergency/success",
    },
    PHARMACY: {
      INDEX: "/(tabs)/home/hospitals/pharmacy",
      UPLOAD_PRESCRIPTION:
        "/(tabs)/home/hospitals/pharmacy/upload-prescription",
      MY_PRESCRIPTION: "/(tabs)/home/hospitals/pharmacy/my-prescriptions",
    },
    LAB: {
      INDEX: "/(tabs)/home/hospitals/lab",
      HISTORY: "/(tabs)/home/hospitals/lab/history",
      SINGLE_LAB_HISTORY_TEST: "/(tabs)/home/hospitals/lab/[labTestId]",
      Lab_HISTORY_TEST_RESULT: "/(tabs)/home/hospitals/lab/test-result",
      DOWNLOAD_SUCCESS: "/(tabs)/home/hospitals/lab/download-successful",
      SUBMIT_SUCCESS: "/(tabs)/home/hospitals/lab/submit-successful",
    },
  },
  BENEFITS: {
    INDEX: "/(tabs)/home/benefits",
  },
  SUPPORT: {
    CONTACT_SUPPORT: "/(tabs)/more/contact-support",
  },
} as const;

export default ApplicationRoutes;

export const APP_ROUTES = {
  HOME: {
    INDEX: "/(tabs)/home",
  },
  APPOINTMENTS: {
    INDEX: "/(tabs)/appointments",
    CREATE: "/(tabs)/appointments/create",
    APPOINTMENT_DETAILS: "/(tabs)/appointments/[id]",
    CANCELLED_APPOINTMENT_SUCCESS:
      "/(tabs)/appointments/cancelled-successfully",
    CREATED_SUCCESSFULLY: "/(tabs)/appointments/created-successfully",
    COMPLETED_APPOINTMENT_DOCTOR: "/(tabs)/appointments/[id]/completed",
  },
  PRESCRIPTIONS: {
    INDEX: "/(tabs)/appointments/prescriptions",
    CREATE: "/(tabs)/appointments/prescriptions/create",
    PREVIEW: "/(tabs)/appointments/prescriptions/preview",
    CREATE_SUCCESSFUL: "/(tabs)/appointments/prescriptions/create-successful",
  },
  PATIENTS: {
    INDEX: "/(tabs)/home/patients",
    PATIENT_DETAILS: "/(tabs)/home/patients/[id]",
    ALL_PATIENTS: "/(tabs)/home/patients/all",
    MEDICAL_HISTORY: "/(tabs)/home/patients/medical-history",
  },
  NOTES: {
    INDEX: "/(tabs)/appointments/notes",
    CREATE: "/(tabs)/appointments/notes/create",
    NOTE_DETAILS: "/(tabs)/appointments/notes/[id]",
  },
  TIME_AVAILABILITY: {
    CALENDAR: "/(tabs)/appointments/time-availabilities/calendar",
    CREATE: "/(tabs)/appointments/time-availabilities",
  },
  SUCCESS_SCREEN: {
    APPOINTMENTS: {
      CANCELLED: "/success-screen/appointments/cancelled",
      DOCTOR_ACCEPTED: "/success-screen/appointments/doctor-accepted",
    },
    TIME_AVAILABILITY: {
      CREATED: "/success-screen/time-availability/created",
    },
    NOTE: {
      CREATED: "/success-screen/note/created",
    },
    REVIEW: {
      CREATED: "/success-screen/review/created",
    },
  },
  NOTIFICATIONS: {
    INDEX: "/(tabs)/home/notifications",
  },
  LAB_TESTS: {
    INDEX: "/(tabs)/appointments/lab-tests",
    CREATE: "/(tabs)/appointments/lab-tests/create",
  },
} as const;
