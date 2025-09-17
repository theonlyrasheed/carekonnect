import CustomSafeArea from "@/components/CustomSafeArea";
import MaterialCommunityIcons from "@expo/vector-icons/build/MaterialCommunityIcons";
import WebView from "react-native-webview";

import { Colors } from "@/constants/Colors";
import { IAppointmentApi, IMeetingAppointmentApi } from "@/interfaces/doctors";
import { IUser } from "@/interfaces/user-account";
import { generateMeetingUrl } from "@/libs/generateMeeting";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface WebViewConsultationProps {
  appointment: IAppointmentApi | IMeetingAppointmentApi;
  user: IUser;
  onBack?: () => void;
  onClose?: () => void;
}

const WebViewConsultation: React.FC<WebViewConsultationProps> = ({
  appointment,
  user,
  onBack,
  onClose,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [webViewKey, setWebViewKey] = useState(0);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [loadProgress, setLoadProgress] = useState(0);

  const webViewRef = useRef<WebView>(null);

  const meetingUrl = appointment ? generateMeetingUrl(appointment) : null;

  const getUserAgent = () => {
    if (Platform.OS === "ios") {
      return "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 CareKonnect Mobile App";
    } else if (Platform.OS === "android") {
      return "Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36 CareKonnect Mobile App";
    } else {
      return "CareKonnect Mobile App";
    }
  };

  // Reset WebView when appointment changes
  useEffect(() => {
    if (appointment) {
      setIsLoading(true);
      setConnectionError(null);
      setLoadProgress(0);
      setWebViewKey((prev) => prev + 1);
    }
  }, [appointment]);

  const handleClose = () => {
    Alert.alert(
      "Leave Consultation",
      "Are you sure you want to leave the consultation?",
      [
        {
          text: "Stay",
          style: "cancel",
        },
        {
          text: "Leave",
          style: "destructive",
          onPress: () => {
            if (onClose) {
              onClose();
            } else if (onBack) {
              onBack();
            }
          },
        },
      ]
    );
  };

  const handleWebViewLoadStart = () => {
    console.log("WebView load started for URL:", meetingUrl);
    setIsLoading(true);
    setConnectionError(null);
    setLoadProgress(0);
  };

  const handleWebViewLoadProgress = (syntheticEvent: any) => {
    const { nativeEvent } = syntheticEvent;
    if (nativeEvent.progress) {
      setLoadProgress(nativeEvent.progress);
    }
  };

  const handleWebViewLoad = () => {
    console.log("WebView load completed");
    setIsLoading(false);
    setConnectionError(null);
    setLoadProgress(1);
  };

  const handleWebViewError = (syntheticEvent: any) => {
    const { nativeEvent } = syntheticEvent;
    console.warn("WebView error: ", nativeEvent);
    setIsLoading(false);

    let errorMessage = "Unable to load consultation. Please try again later.";

    if (nativeEvent.description) {
      if (nativeEvent.description.includes("client-side exception")) {
        errorMessage =
          "The consultation application encountered an error. This may be due to browser compatibility issues. Please try refreshing or contact support if the problem persists.";
      } else if (nativeEvent.description.includes("net::ERR_")) {
        errorMessage =
          "Network connection error. Please check your internet connection and try again.";
      } else if (nativeEvent.description.includes("SSL")) {
        errorMessage =
          "Secure connection error. Please try again or contact support.";
      }
    }

    setConnectionError(errorMessage);

    console.error("WebView error details:", {
      code: nativeEvent.code,
      description: nativeEvent.description,
      url: nativeEvent.url,
    });
  };

  const handleWebViewHttpError = (syntheticEvent: any) => {
    const { nativeEvent } = syntheticEvent;
    console.warn("WebView HTTP error: ", nativeEvent);
    setIsLoading(false);
    setConnectionError(
      `HTTP Error ${nativeEvent.statusCode}: Unable to load consultation. Please try again.`
    );
  };

  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      console.log("WebView message received:", data);

      // Handle consultation-specific messages
      if (data.status === "consultation_ended") {
        Alert.alert("Consultation Ended", "The consultation has been ended.", [
          {
            text: "OK",
            onPress: () => {
              if (onBack) onBack();
            },
          },
        ]);
        return;
      }

      if (data.status === "consultation_error") {
        // Don't show error for Notification is not defined - it's expected in WebView
        if (data.error && data.error.includes("Notification is not defined")) {
          console.log("Ignoring Notification error - expected in WebView");
          return;
        }

        setConnectionError(
          data.message || "An error occurred during the consultation."
        );
        return;
      }

      // Log other messages but don't act on them
      console.log("WebView message ignored:", data);
    } catch (error) {
      console.error("Error parsing WebView message:", error);
    }
  };

  const handleNavigationStateChange = (navState: any) => {
    console.log("Navigation state changed:", navState.url);

    // Check if the URL indicates consultation ended or error
    if (
      navState.url.includes("consultation-ended") ||
      navState.url.includes("error")
    ) {
      console.log("Consultation ended or error detected");
      Alert.alert(
        "Consultation Ended",
        "The consultation has been ended or an error occurred.",
        [
          {
            text: "OK",
            onPress: () => {
              if (onBack) onBack();
            },
          },
        ]
      );
    }
  };

  // injected JavaScript to handle WebView-specific issues
  const injectedJavaScript = `
    (function() {
      console.log('Consultation WebView JavaScript injected');
      
      // Polyfill for Notification API (WebView doesn't support it)
      if (typeof window.Notification === 'undefined') {
        window.Notification = {
          permission: 'denied',
          requestPermission: function() {
            return Promise.resolve('denied');
          }
        };
      }
      
      // Polyfill for other common WebView missing APIs
      if (typeof window.navigator.mediaDevices === 'undefined') {
        window.navigator.mediaDevices = {
          getUserMedia: function() {
            return Promise.reject(new Error('Media devices not supported'));
          }
        };
      }
      
      // Simple error monitoring (ignore expected WebView errors)
      window.addEventListener('error', function(event) {
        if (event.error && event.error.message) {
          const errorMessage = event.error.message;
          
          // Ignore common WebView errors that don't affect functionality
          if (errorMessage.includes('Notification is not defined') ||
              errorMessage.includes('navigator.mediaDevices') ||
              errorMessage.includes('getUserMedia')) {
            console.log('Ignoring expected WebView error:', errorMessage);
            return;
          }
          
          window.ReactNativeWebView.postMessage(JSON.stringify({
            status: 'consultation_error',
            message: 'An error occurred while loading the consultation.',
            error: errorMessage
          }));
        }
      });
      
      true;
    })();
  `;

  if (!meetingUrl) {
    return (
      <CustomSafeArea removeTopSpacing>
        <View style={styles.errorContainer}>
          <MaterialCommunityIcons
            name='alert-circle'
            size={60}
            color={Colors.RED.SEVEN}
          />
          <Text style={styles.errorTitle}>Consultation Error</Text>
          <Text style={styles.errorMessage}>
            Unable to load consultation. Please try again.
          </Text>
          <TouchableOpacity
            style={styles.errorButton}
            onPress={() => {
              if (onBack) onBack();
            }}
          >
            <Text style={styles.errorButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </CustomSafeArea>
    );
  }

  //  doctor name from appointment data
  const getDoctorName = () => {
    if ("doctorName" in appointment) {
      return appointment.doctorName;
    }
    if ("doctor" in appointment && appointment.doctor) {
      const doctorUser = appointment.doctor.users;
      if (doctorUser) {
        return (
          doctorUser.fullName ||
          `${doctorUser.firstName || ""} ${doctorUser.lastName || ""}`.trim() ||
          "Doctor"
        );
      }
    }
    return "Doctor";
  };

  //  consultation type
  const getConsultationType = () => {
    if ("consultationType" in appointment) {
      return appointment.consultationType;
    }
    return "Online";
  };

  return (
    <CustomSafeArea>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Virtual Consultation</Text>
            <Text style={styles.headerSubtitle}>
              {getDoctorName()} • {getConsultationType()}
            </Text>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <MaterialCommunityIcons
              name='close'
              size={24}
              color={Colors.light.icon}
            />
          </TouchableOpacity>
        </View>

        {/* WebView Container */}
        <View style={styles.webViewContainer}>
          {isLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size='large' color={Colors.light.primary} />
              <Text style={styles.loadingText}>
                Connecting to consultation... {Math.round(loadProgress * 100)}%
              </Text>
            </View>
          )}

          {connectionError && (
            <View style={styles.errorOverlay}>
              <View style={styles.errorContent}>
                <MaterialCommunityIcons
                  name='wifi-off'
                  size={48}
                  color={Colors.RED.SEVEN}
                />
                <Text style={styles.errorOverlayTitle}>Connection Failed</Text>
                <Text style={styles.errorOverlayText}>{connectionError}</Text>
                <TouchableOpacity
                  style={styles.retryButton}
                  onPress={() => {
                    setConnectionError(null);
                    setIsLoading(true);
                    setLoadProgress(0);
                    setWebViewKey((prev) => prev + 1);
                  }}
                >
                  <Text style={styles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <WebView
            key={webViewKey}
            ref={webViewRef}
            source={{ uri: meetingUrl }}
            style={styles.webView}
            onLoadStart={handleWebViewLoadStart}
            onLoadProgress={handleWebViewLoadProgress}
            onLoad={handleWebViewLoad}
            onError={handleWebViewError}
            onHttpError={handleWebViewHttpError}
            onMessage={handleWebViewMessage}
            onNavigationStateChange={handleNavigationStateChange}
            injectedJavaScript={injectedJavaScript}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            scalesPageToFit={true}
            allowsBackForwardNavigationGestures={false}
            userAgent={getUserAgent()}
            mediaPlaybackRequiresUserAction={false}
            allowsInlineMediaPlayback={true}
            mixedContentMode='compatibility'
            cacheEnabled={false}
            incognito={true}
            pullToRefreshEnabled={false}
            bounces={false}
            scrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            automaticallyAdjustContentInsets={false}
            contentInsetAdjustmentBehavior='never'
            hideKeyboardAccessoryView={true}
            keyboardDisplayRequiresUserAction={false}
            allowsProtectedMedia={true}
            onShouldStartLoadWithRequest={(request) => {
              console.log("Should start load with request:", request.url);
              return true;
            }}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.securityInfo}>
            <MaterialCommunityIcons
              name='shield-check'
              size={16}
              color={Colors.light.primary}
            />
            <Text style={styles.securityText}>
              Your consultation is secured with end-to-end encryption
            </Text>
          </View>
        </View>
      </View>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.background,
    paddingHorizontal: 40,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.primary,
    marginTop: 20,
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: Colors.light.icon,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },
  errorButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  errorButtonText: {
    color: Colors.light.white,
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.secondary1,
    backgroundColor: Colors.light.white,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.primary,
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.light.icon,
  },
  closeButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.secondary1,
  },
  webViewContainer: {
    flex: 1,
    position: "relative",
  },
  webView: {
    flex: 1,
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.light.background,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  loadingText: {
    fontSize: 16,
    color: Colors.light.primary,
    marginTop: 15,
    fontWeight: "500",
  },
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.light.background,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  errorContent: {
    alignItems: "center",
    paddingHorizontal: 40,
  },
  errorOverlayTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.light.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  errorOverlayText: {
    fontSize: 14,
    color: Colors.light.icon,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: Colors.light.white,
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Colors.light.white,
    borderTopWidth: 1,
    borderTopColor: Colors.light.secondary1,
  },
  securityInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  securityText: {
    fontSize: 12,
    color: Colors.light.icon,
    marginLeft: 8,
  },
});

export default WebViewConsultation;
