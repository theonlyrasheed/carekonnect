import { useState, useEffect } from "react";
import * as track from "expo-tracking-transparency";
import { Platform } from "react-native";
import { trackError } from "@/services/mixpanel";
import { requestCameraAndAudioPermission } from "@/libs/permission";

const useTrackingTransparency = (): any => {
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    const checkStatus = async () => {
      if (Platform.OS !== "android") {
        try {
          await request();
          const currentStatus = await track.getTrackingPermissionsAsync();
          const status = currentStatus ? "authorized" : "denied";
          setStatus(status);
        } catch (e) {
          setStatus("denied");
          trackError("check-status-tracking-transparency-error", e);
        }
      } else {
        setStatus("unsupported");
      }
    };
    requestCameraAndAudioPermission();
    checkStatus();
  }, []);

  const request = async () => {
    if (Platform.OS !== "android") {
      try {
        const permissionStatus = await track.requestTrackingPermissionsAsync();
        const status = permissionStatus ? "authorized" : "denied";
        setStatus(status);
        return status;
      } catch (e) {
        trackError("request-tracking-transparency-error", e);
      }
    } else {
      return "unsupported";
    }
  };

  return [status, request];
};

export default useTrackingTransparency;
