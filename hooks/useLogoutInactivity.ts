import { inactivityTimeoutKey } from "@/constants/asyncStorage";
// import { handleSessionExpire } from "@/exception/UnauthorizedUser";
import * as SecureStore from "expo-secure-store";

export const useLogoutInactivity = () => {
  const inactive = async () => {
    // check that time is less than 3 min
    
    const lastActiveTime = await SecureStore.getItemAsync(inactivityTimeoutKey);
    if (
      lastActiveTime &&
      Date.now() - parseInt(lastActiveTime) < 25 * 60 * 1000
    ) {
      return;
    }
    await SecureStore.setItemAsync(inactivityTimeoutKey, (Date.now().toString()));
    // handleSessionExpire();
  };
  const active = async () => {
    await SecureStore.setItemAsync(inactivityTimeoutKey, (Date.now().toString()));
  };
  return [active, inactive];
};

