import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";
import { IAccessToken, IUser } from "@/interfaces/user-account";
import {
  carekonnectAuthToken,
  carekonnectUser,
} from "@/constants/asyncStorage";
import onboardingService from "@/services/onboarding.service";

async function saveUser(user: IUser) {
  try {
    await SecureStore.setItemAsync(carekonnectUser, JSON.stringify(user));
  } catch (error) {
    Toast.show({
      type: "error",
      text1: "Something went wrong",
    });
  }
}

async function getUser(apiUpdate?: boolean) {
  try {
    if (apiUpdate) {
      const { data } = await onboardingService.getMe();
      await saveUser(data);
    }
    const user = await SecureStore.getItemAsync(carekonnectUser);
    if (user) {
      return (await JSON.parse(user as string)) as IUser;
    }
  } catch (error) {
    // removing this toast because we should not be letting user know that
    console.log("error: ", error);
  }
  // return null because of the way Anslem handled the useUser hook
  return null;
}

async function saveAuthToken(token: IAccessToken) {
  try {
    await SecureStore.setItemAsync(carekonnectAuthToken, JSON.stringify(token));
  } catch (error) {
    Toast.show({
      type: "error",
      text1: "Something went wrong",
    });
    console.log("error: ", error);
  }
}

async function getAuthToken() {
  try {
    const token = await SecureStore.getItemAsync(carekonnectAuthToken);
    if (token !== undefined) {
      const tokenObj = JSON.parse(token as string);
      return tokenObj;
    }
  } catch (error) {
    console.log("error: ", error);
  }
}

async function clearStore() {
  try {
    await SecureStore.deleteItemAsync(carekonnectUser);
    await SecureStore.deleteItemAsync(carekonnectAuthToken);
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
}

export { saveUser, getUser, saveAuthToken, getAuthToken, clearStore };
