import { carekonnectLocationKey } from "@/constants/asyncStorage";
import * as SecureStore from "expo-secure-store";

async function saveLocation(location: { latitude: number; longitude: number }) {
  try {
    await SecureStore.setItemAsync(
      carekonnectLocationKey,
      JSON.stringify(location),
    );
  } catch (error) {}
}

async function getLocation() {
  try {
    const location = await SecureStore.getItemAsync(carekonnectLocationKey);
    if (location) {
      return JSON.parse(location) as { latitude: number; longitude: number };
    }
  } catch (error) {}
  return null;
}

async function clearLocation() {
  try {
    await SecureStore.deleteItemAsync(carekonnectLocationKey);
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
}

export { saveLocation, getLocation, clearLocation };
