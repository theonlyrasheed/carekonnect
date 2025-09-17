import Button from "@/components/global/Button";
import CopyToClipboard from "@/components/global/CopyToClipboard";
import ApplicationRoutes from "@/config/routes";
import { IAppointmentApi } from "@/interfaces/doctors";
import { generateMeetingUrl } from "@/libs/generateMeeting";
import { RelativePathString, router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const JoinConsultation = ({
  appointment,
  isLoading,
}: {
  appointment: IAppointmentApi;
  isLoading: boolean;
}) => {
  const joinMeeting = () => {
    if (!appointment) return;

    router.replace({
      pathname: ApplicationRoutes.TABS.APPOINTMENTS.CONSULTATION.replace(
        "[id]",
        appointment?.id
      ) as RelativePathString,
      params: {
        id: appointment?.appointmentRef,
      },
    });
  };

  const url = generateMeetingUrl(appointment);

  return (
    <View style={styles.container}>
      <Button
        text='Join Virtual Consultation'
        extraStyles={{ width: "100%" }}
        onPress={joinMeeting}
        disabled={isLoading}
      />

      {url && (
        <CopyToClipboard textToCopy={url} label='Copy Consultation Link' />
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
