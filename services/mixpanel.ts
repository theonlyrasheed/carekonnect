//Import Mixpanel API
import { Mixpanel } from "mixpanel-react-native";
import env from "@/env";
import { getUser } from "@/store/user";
import useAuthStore from "@/store/zustand/auth.zustand";

// Set up an instance of Mixpanel
const trackAutomaticEvents = true;
const useNative = false;
const mixpanel = new Mixpanel(
  env.MIXPANEL_KEY as string,
  trackAutomaticEvents,
  useNative,
);
mixpanel.init(false, {});

export const track = (name: string, properties: Record<string, any> = {}) => {
  properties.app_user = {
    email: useAuthStore?.getState()?.currentUser?.email,
  };
  mixpanel.timeEvent(name);
  mixpanel.track(name, properties);
  console.table({ name, properties});
  
};
export const trackError = (
  name: string,
  properties: Record<string, any> = {},
) => {
  track(`error_${name}`, {
    type: "Error",
    ...properties,
  });
};

export const errorHandler = (error: Error, stackTrace: string) => {
  /* Log the error to an error reporting service */
  trackError("un_catch" + stackTrace, {
    type: "Serious level error",
    error,
    stackTrace,
  });
};

export const identifyTracker = async (
  id?: string,
  name?: string,
  email?: string,
) => {
  const user = await getUser()
  await mixpanel.identify(id || user?.id);

  // Identify must be called before properties are set
  mixpanel.getPeople().set("$name", name || user?.firstName);
  mixpanel.getPeople().set("$email", email || user?.email);
};
