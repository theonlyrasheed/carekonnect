import React, { useEffect, useState } from "react";
import { Platform } from "react-native";

interface JitsiWrapperProps {
  children: React.ReactNode;
  onJitsiLoaded: (JitsiComponent: any) => void;
  onError: (error: string) => void;
  onLoading: (loading: boolean) => void;
}

export const useJitsiModule = () => {
  const [JitsiMeeting, setJitsiMeeting] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadJitsi = async () => {
      try {
        // Check if we're on a supported platform
        if (Platform.OS === "web") {
          setError("Jitsi Meet is not supported on web platform");
          setIsLoading(false);
          return;
        }

        // Try to load the Jitsi module
        let jitsiModule;
        try {
          jitsiModule = require("@jitsi/react-native-sdk");
        } catch (requireError) {
          throw new Error(
            `Jitsi SDK not available: ${requireError instanceof Error ? requireError.message : String(requireError)}`
          );
        }

        // Find the JitsiMeeting component
        let JitsiComponent = null;

        // Try different ways to access the component
        if (jitsiModule.JitsiMeeting) {
          JitsiComponent = jitsiModule.JitsiMeeting;
        } else if (jitsiModule.default && jitsiModule.default.JitsiMeeting) {
          JitsiComponent = jitsiModule.default.JitsiMeeting;
        } else if (jitsiModule.default) {
          JitsiComponent = jitsiModule.default;
        } else {
          // Check all keys for any component that might be Jitsi
          const keys = Object.keys(jitsiModule);

          // Look for any component that might be the Jitsi meeting component
          for (const key of keys) {
            if (
              key.toLowerCase().includes("jitsi") ||
              key.toLowerCase().includes("meeting")
            ) {
              JitsiComponent = jitsiModule[key];
              break;
            }
          }
        }

        if (JitsiComponent) {
          setJitsiMeeting(() => JitsiComponent);
        } else {
          setError(
            "JitsiMeeting component not found in SDK. This might be due to a module conflict or missing native dependencies."
          );
        }
      } catch (error) {
        setError(
          `Jitsi Meet SDK is not available: ${error instanceof Error ? error.message : String(error)}`
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadJitsi();
  }, []);

  return { JitsiMeeting, isLoading, error };
};

const JitsiWrapper: React.FC<JitsiWrapperProps> = ({
  children,
  onJitsiLoaded,
  onError,
  onLoading,
}) => {
  const { JitsiMeeting, isLoading, error } = useJitsiModule();

  useEffect(() => {
    onLoading(isLoading);
    if (error) {
      onError(error);
    } else if (JitsiMeeting) {
      onJitsiLoaded(JitsiMeeting);
    }
  }, [JitsiMeeting, isLoading, error, onJitsiLoaded, onError, onLoading]);

  return <>{children}</>;
};

export default JitsiWrapper;
