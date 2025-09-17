import { Colors } from "@/constants/Colors";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface ZoomWrapperProps {
  children: React.ReactNode;
}

const ZoomWrapper: React.FC<ZoomWrapperProps> = ({ children }) => {
  const [isZoomAvailable, setIsZoomAvailable] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkZoomAvailability = async () => {
      try {
        if (Platform.OS === "web") {
          setIsZoomAvailable(false);
          setError("Zoom Video SDK is not supported on web platform");
          return;
        }

        // Disable Zoom on Android due to native library issues (comment this to allow zoom on android)
        if (Platform.OS === "android") {
          setIsZoomAvailable(false);
          setError(
            "Zoom Video SDK is not available on Android devices due to native library compatibility issues"
          );
          return;
        }

        try {
          const zoomModule = require("@zoom/react-native-videosdk");
          if (zoomModule && zoomModule.ZoomVideoSdkProvider) {
            setIsZoomAvailable(true);
          } else {
            setIsZoomAvailable(false);
            setError("Zoom Video SDK not properly configured");
          }
        } catch (error) {
          console.warn("Zoom Video SDK not available on iOS:", error);
          setIsZoomAvailable(false);
          setError("Zoom Video SDK not available on this iOS device");
        }
      } catch (error) {
        console.warn("Zoom Video SDK not available:", error);
        setIsZoomAvailable(false);
        setError(
          "Zoom Video SDK native libraries not available on this device architecture"
        );
      }
    };

    checkZoomAvailability();
  }, []);

  if (isZoomAvailable === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color='#007AFF' />
        <Text style={styles.loadingText}>Checking Zoom availability...</Text>
      </View>
    );
  }

  if (!isZoomAvailable) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Zoom Video SDK Not Available</Text>
        <Text style={styles.errorText}>
          {error ||
            "Zoom Video SDK is not available on this device or architecture."}
        </Text>
        <Text style={styles.errorSubText}>
          Please try using WebRTC instead, which is more reliable and
          compatible.
        </Text>
      </View>
    );
  }

  // Only render ZoomVideoSdkProvider if Zoom is available (iOS only)
  try {
    const { ZoomVideoSdkProvider } = require("@zoom/react-native-videosdk");
    return <ZoomVideoSdkProvider>{children}</ZoomVideoSdkProvider>;
  } catch (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Zoom Video SDK Error</Text>
        <Text style={styles.errorText}>
          Failed to initialize Zoom Video SDK. Please try using WebView instead.
        </Text>
        <Text style={styles.errorSubText}>
          This may be due to unsupported device architecture or missing native
          libraries.
        </Text>
      </View>
    );
  }
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  loadingText: {
    color: "white",
    fontSize: 16,
    marginTop: 16,
    textAlign: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
    paddingHorizontal: 32,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    color: Colors.OTHERS.error,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  errorText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 22,
  },
  errorSubText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    opacity: 0.7,
    lineHeight: 20,
  },
});

export default ZoomWrapper;
