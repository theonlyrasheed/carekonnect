import { fetchMeetingAppointmentById } from "@/services/appointment.service";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";

import React from "react";
import { useUser } from "@/hooks/useUser";
import EmptyFallback from "@/components/global/EmptyFallback";
import { ThemedText } from "@/components/atoms/ThemedText";
import ConsultationWrapper from "./Wrapper";
import { View } from "react-native";

export default function VideoConsultation() {
  // const ConsultationWrapper = React.lazy(() => import("./Wrapper"));
  const { id, appointmentRef } = useLocalSearchParams();
  const appointment = useQuery({
    queryKey: ["fetchMeetingAppointmentById:" + appointmentRef],
    queryFn: async () => fetchMeetingAppointmentById(appointmentRef as string),
  });
  const user = useUser();

  if (appointment.isLoading || appointment.isFetching) {
    return (
      <View style={{ paddingTop: 166 }}>
        <EmptyFallback
          iconName="dot-circle-o"
          title={`Setting up!...`}
          message={`Preparing your consultation — please hold on.`}
        />
      </View>
    );
  }
  if (!user?.user || !appointment.data) {
    return (
      <EmptyFallback
        title={`You do not have access to this consultation.`}
        message={`This consultation has not started, ended, or not valid.`}
      />
    );
  }
  // return <ThemedText style={{ fontSize: 69 }}>Kio</ThemedText>;
  return <ConsultationWrapper appointment={appointment.data} user={user} />;
}
