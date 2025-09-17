import { fetchMeetingAppointmentById } from "@/services/appointment.service";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import JitsiConsultation from "@/components/atoms/Appointments/JitsiConsultation";
import WebRTCConsultation from "@/components/atoms/Appointments/WebRTCConsultation";
import WebViewConsultation from "@/components/atoms/Appointments/WebViewConsultation";
import ZoomConsultation from "@/components/atoms/Appointments/ZoomConsultation";
import ZoomWrapper from "@/components/atoms/Appointments/ZoomWrapper";
import EmptyFallback from "@/components/global/EmptyFallback";
import ApplicationRoutes from "@/config/routes";

type SdkType = "webrtc" | "jitsi" | "zoom" | "webview" | null;

export default function ConsultationScreen() {
  const { id: appointmentRef } = useLocalSearchParams<{ id: string }>();
  const [sdkType, setSdkType] = useState<SdkType>(null);
  const router = useRouter();

  const appointment = useQuery({
    queryKey: ["fetchMeetingAppointmentById:" + appointmentRef],
    queryFn: () => {
      return fetchMeetingAppointmentById(appointmentRef);
    },
    enabled: !!appointmentRef,
  });

  const handleBack = () => {
    if (router.canGoBack()) {
      // router.back();
      router.replace(ApplicationRoutes.TABS.APPOINTMENTS.INDEX);
    } else {
      router.replace(ApplicationRoutes.TABS.APPOINTMENTS.INDEX);
    }
  };

  const handlesdkTypeChange = (type: SdkType) => {
    //comment this to allow zoom on android
    // if (type === "zoom" && Platform.OS === "android") {
    //   Alert.alert(
    //     "Zoom Not Available",
    //     "Zoom Video SDK is not available on Android devices due to native library compatibility issues. Please use WebRTC, Jitsi, or WebView instead.",
    //     [{ text: "OK" }]
    //   );
    //   return;
    // }
    setSdkType(type);
  };

  const hasAppointmentData = !!appointment.data;
  const hasUserData = hasAppointmentData && (appointment.data as any)?.me;
  const isLoading = appointment.isLoading || appointment.isFetching;

  return (
    <>
      {isLoading ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <EmptyFallback
            iconName='dot-circle-o'
            title={`Setting up!...`}
            message={`Preparing your consultation — please hold on.`}
          />
        </View>
      ) : !hasAppointmentData || !hasUserData ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <EmptyFallback
            title={`You do not have access to this consultation.`}
            message={`This consultation has not started, ended, or not valid.`}
          />
        </View>
      ) : (
        <View style={{ flex: 1, marginTop: sdkType ? 20 : 100 }}>
          {/* SDK Type Toggle */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                sdkType === "webview" && styles.toggleButtonActive,
              ]}
              onPress={() => handlesdkTypeChange("webview")}
            >
              <Text
                style={[
                  styles.toggleButtonText,
                  sdkType === "webview" && styles.toggleButtonTextActive,
                ]}
              >
                WebView
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                sdkType === "webrtc" && styles.toggleButtonActive,
              ]}
              onPress={() => handlesdkTypeChange("webrtc")}
            >
              <Text
                style={[
                  styles.toggleButtonText,
                  sdkType === "webrtc" && styles.toggleButtonTextActive,
                ]}
              >
                WebRTC
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                sdkType === "jitsi" && styles.toggleButtonActive,
              ]}
              onPress={() => handlesdkTypeChange("jitsi")}
            >
              <Text
                style={[
                  styles.toggleButtonText,
                  sdkType === "jitsi" && styles.toggleButtonTextActive,
                ]}
              >
                Jitsi
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                sdkType === "zoom" && styles.toggleButtonActive,
              ]}
              onPress={() => handlesdkTypeChange("zoom")}
            >
              <Text
                style={[
                  styles.toggleButtonText,
                  sdkType === "zoom" && styles.toggleButtonTextActive,
                ]}
              >
                Zoom
              </Text>
            </TouchableOpacity>
          </View>

          {/* SDK Component */}
          {sdkType === "zoom" ? (
            <ZoomWrapper>
              <ZoomConsultation
                sessionId={appointment.data?.sessionId}
                signature={appointment.data?.signature}
                topic={appointment.data?.topic}
                user={(appointment.data as any)?.me}
                onBack={handleBack}
              />
            </ZoomWrapper>
          ) : sdkType === "webrtc" ? (
            <WebRTCConsultation
              sessionId={appointment.data?.sessionId}
              signature={appointment.data?.signature}
              topic={appointment.data?.topic}
              user={(appointment.data as any)?.me}
              onBack={handleBack}
            />
          ) : sdkType === "jitsi" ? (
            <JitsiConsultation
              sessionId={appointment.data?.sessionId}
              signature={appointment.data?.signature}
              topic={appointment.data?.topic}
              user={(appointment.data as any)?.me}
              onBack={handleBack}
            />
          ) : sdkType === "webview" ? (
            <WebViewConsultation
              appointment={appointment.data}
              user={(appointment.data as any)?.me}
              onBack={handleBack}
            />
          ) : (
            <EmptyFallback
              title={`No SDK selected`}
              message={`Please select an SDK to continue.`}
            />
          )}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  toggleContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    margin: 16,
    borderRadius: 8,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  toggleButtonActive: {
    backgroundColor: "#007AFF",
  },
  toggleButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  toggleButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
  toggleButtonTextActive: {
    fontWeight: "600",
  },
  toggleButtonTextDisabled: {
    color: "rgba(255, 255, 255, 0.5)",
  },
});
