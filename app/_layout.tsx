import {
  SplashScreen,
  router,
  Slot,
  Stack,
  useNavigationContainerRef,
} from "expo-router";
import React, { useEffect } from "react";
import Toast from "react-native-toast-message";
import useToast from "@/hooks/useToast";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
} from "@tanstack/react-query";
import { checkLogin } from "@/utils/auth";
import ApplicationRoutes from "@/config/routes";
import useAuthStore from "@/store/zustand/auth.zustand";
import { getUser } from "@/store/user";
import { Alert, KeyboardAvoidingView, Platform } from "react-native";
import { errorHandler, track } from "@/services/mixpanel";
import { useAppLoad } from "@/hooks/useAppLoad";
import InactivityTemplate from "@/template/Inactivity/template";
import TopMessage from "@/template/TopNotification/TopMessage";
import { ThemedView } from "@/components/ThemedView";
import { LoaderComponent } from "@/libs/loader";
import useTrackingTransparency from "@/hooks/useTrackingTransparency";
import DoNotScreen from "./do-not-track";
import { useSentry } from "@/hooks/useSentry";
import { usePushNotifications } from "@/hooks/usePushNotifications";
// import { KeyboardProvider } from 'react-native-keyboard-controller';
// import { KeyboardAwareScrollView, KeyboardToolbar } from 'react-native-keyboard-controller';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();
const Setup = () => {
  const updateUser = useAuthStore((state) => state.updateCurrentUser);
  // Initialize push notifications
  const { expoPushToken } = usePushNotifications();
  const userAction = async () => {
    const isLoggedIn = await checkLogin();
    const user = await getUser();
    if (isLoggedIn && user) {
      updateUser(user);
      // router.dismissAll();
      // router.dismissTo(ApplicationRoutes.TABS.HOME);
    }
  };
  const { loaded } = useAppLoad(async () => {
    await userAction();
    await SplashScreen.hideAsync();
  });

  const { toastConfig } = useToast();

  const [canTrack, requestTrack] = useTrackingTransparency();

  // const ref = useNavigationContainerRef();

  // React.useEffect(() => {
  //   if (ref?.current) {
  //     useSentry.navigationIntegration.registerNavigationContainer(ref);
  //   }
  // }, [ref]);

  // React.useEffect(() => {
  //   requestTrack?.();
  // }, []);

  React.useEffect(() => {
    track("SplashScreen", { loaded, message: "Read" });
    userAction();
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  React.useEffect(() => {
    if (expoPushToken) {
      console.log("Push token in app layout:", expoPushToken);
    }
  }, [expoPushToken]);

  if (canTrack === "denied") {
    Alert.alert(
      "Data processing is Denied",
      "You have denied tracking, which means you cannot use this service. Please enable tracking to proceed, by reinstalling the app.",
    );
    return <DoNotScreen />;
  }

  if (!loaded) return null;
  track("loaded-status", {
    loaded,
    message: "attempting to check loaded status",
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      {/* <KeyboardProvider>
    <KeyboardAwareScrollView> */}

      <React.Fragment>
        {/* <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack> */}
        <InactivityTemplate>
          <Slot />
        </InactivityTemplate>
        <Toast config={toastConfig} />
        <LoaderComponent />
      </React.Fragment>
      {/* </KeyboardAwareScrollView> */}
      {/* <KeyboardToolbar /> */}
      {/* </KeyboardProvider> */}
    </KeyboardAvoidingView>
  );
};
export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <TopMessage />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Setup />
      </KeyboardAvoidingView>
    </QueryClientProvider>
  );
}
