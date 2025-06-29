import { StyleSheet, View } from "react-native";
import React from "react";
import Button from "@/components/global/Button";
import CopyToClipboard from "@/components/global/CopyToClipboard";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { generateMeetingUrl } from "@/libs/generateMeeting";

const JoinConsultation = (appointment: Record<string, string>) => {
  const joinMeeting = () => {
    if (!appointment) return;
    router.push({
      pathname: ApplicationRoutes.TABS.APPOINTMENTS.CALL,
      params: {
        appointmentRef: appointment?.appointmentRef as string,
        id: appointment?.id as string,
      },
    });
  };

  const url = generateMeetingUrl(appointment);
  return (
    <View style={styles.container}>
      <Button
        text="Join Virtual Consultation"
        extraStyles={{ width: "100%" }}
        onPress={joinMeeting}
      />

      {url && (
        <CopyToClipboard textToCopy={url} label="Copy Consultation Link" />
      )}
    </View>
  );
};

export default JoinConsultation;

const styles = StyleSheet.create({
  container: {
    gap: 28,
    alignItems: "center",
    paddingHorizontal: 20,
    width: "100%",
  },
});
