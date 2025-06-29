import { useState, useEffect, useRef } from "react";
import { Platform } from "react-native";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { savePushToken } from "@/services/notification.service";
import { useUser } from "./useUser";

export function usePushNotifications() {
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState<
    Notifications.Notification | undefined
  >(undefined);
  const notificationListener = useRef<Notifications.EventSubscription>();
  const responseListener = useRef<Notifications.EventSubscription>();
  const { isLoggedIn: isAuthenticated } = useUser();

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then((token) => {
        if (token) {
          setExpoPushToken(token);

          if (isAuthenticated) {
            saveToken({ token });
          }
        }
      })
      .catch((error: any) => console.error("Push notification error:", error));

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        setNotification(notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log(response);
      });

    return () => {
      notificationListener.current.remove();
      responseListener.current.remove();
    };
  }, []);

  // Re-send token when auth state changes and we have a token
  useEffect(() => {
    if (isAuthenticated && expoPushToken) {
      saveToken({ token: expoPushToken });
    }
  }, [isAuthenticated]);

  async function registerForPushNotificationsAsync() {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        handleRegistrationError(
          "Permission not granted to get push token for push notification!",
        );
        return null;
      }
      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ??
        Constants?.easConfig?.projectId;
      if (!projectId) {
        handleRegistrationError("Project ID not found");
        return null;
      }
      try {
        const pushTokenString = (
          await Notifications.getExpoPushTokenAsync({ projectId })
        ).data;
        console.log("Push token obtained:", pushTokenString);
        return pushTokenString;
      } catch (e: unknown) {
        handleRegistrationError(`${e}`);
        return null;
      }
    } else {
      handleRegistrationError(
        "Must use physical device for push notifications",
      );
      return null;
    }
  }

  function handleRegistrationError(errorMessage: string) {
    console.warn("Push notification error:", errorMessage);
    return null;
  }

  async function saveToken({ token }: { token: string }) {
    if (!token || token === "") {
      console.warn("No token to save");
      return;
    }

    if (!isAuthenticated) {
      console.log("User not authenticated, skipping push token save");
      return;
    }

    try {
      await savePushToken({ token, type: Platform.OS });
      console.log("Push token sent to backend");
    } catch (error) {
      console.error("Failed to send push token:", error);
    }
  }

  return {
    expoPushToken,
    notification,
    saveToken,
  };
}
