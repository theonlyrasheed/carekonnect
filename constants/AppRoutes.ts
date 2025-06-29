import { Href } from "expo-router";

const appRoutes = {
  ONBOARDING: "guest/onboarding",
  CREATE_ACCOUNT: "guest/create-account",
  VERIFY_ACCOUNT: "guest/verify-account",
  CONGRATULATIONS: "congratulations",
  LOGIN: "guest/login",
  LOGOUT: "guest/logout",
  FORGOT_PASSWORD: "guest/forgot-password",
  RESET_PASSWORD: "guest/reset-password",
  HOME: "(tabs)",
  DASHBOARD: "index",
  MENU: "menu",
  CLAIMS: "claims",
  ABOUT_INSURER: "/(tabs)/new-policy/insurer",
  POLICY_BY_CATEGORY: "/(tabs)/new-policy/policy-by-category",
  INSURER_POLICY_DETAILS: "/(tabs)/new-policy/insurer-policy-detail",
  UNDERWRITING_FORM: "/(tabs)/new-policy/underwriting",
  UNDERWRITING_PRICING: "/(tabs)/new-policy/pricing",
  PAYMENT_RECEIPT: "/(tabs)/new-policy/payment-receipt",
  PERSONAL_INFORMATION: "/(tabs)/profile",
  EDIT_PERSONAL_INFORMATION: "/(tabs)/profile/edit-personal-information",
  EDIT_KYC_INFORMATION: "/(tabs)/profile/edit-kyc-information",
  HELP_AND_SUPPORT: "/(tabs)/profile/help-and-support",
  SECURITY_PASSWORD: "/(tabs)/profile/security",
  VIEW_POLICY_INFORMATION: "/(tabs)/policy/view",
  POLICY_INFORMATION: "/(tabs)/policy",
  VIEW_POLICY_INSPECTION_INFORMATION: "/(tabs)/policy/inspection",
  START_CLAIMS: "/(tabs)/claims/start-claims",
  CREATE_CLAIMS: "/(tabs)/claims/claims-form",
  VIEW_CLAIMS: "/(tabs)/claims/view",
  UPDATE_CLAIMS: "/(tabs)/claims/claims-form-edit",
  NOTIFICATION: "/(tabs)/notification",
};

type app = keyof typeof appRoutes;
type InterfaceAppRoutes = {
  [K in app]: Href<string>;
};
export default appRoutes as InterfaceAppRoutes;
export const routes = appRoutes;
