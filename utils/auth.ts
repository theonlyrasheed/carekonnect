import { DateTime } from "luxon";
import { clearStore, getAuthToken } from "@/store/user";
import useAuthStore from "@/store/zustand/auth.zustand";
import ApplicationRoutes from "@/config/routes";
import onboardingService from "@/services/onboarding.service";
import { router } from "expo-router";

export function isTokenExpired(expiresAtString: string) {
  const expiresAt = DateTime.fromISO(expiresAtString);
  const now = DateTime.now();
  return expiresAt <= now;
}

export const checkLogin = async () => {
  const accessToken = await getAuthToken();
  if (!accessToken) return false;
  const expired = isTokenExpired(accessToken?.expiresAt);
  if (expired) {
    return false;
  }
  return true;
};

export const logout = async () => {
  await clearStore();
  useAuthStore.setState({ currentUser: null });
  useAuthStore.setState({ });
  
  await onboardingService.logout();
    router.dismissAll();
  router.dismissTo(ApplicationRoutes.ONBOARDING.MAIN);
};
