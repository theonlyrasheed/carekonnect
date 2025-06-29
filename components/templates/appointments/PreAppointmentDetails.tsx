import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import Button from "@/components/global/Button";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import DetailsLayoutItem from "@/components/global/DetailsLayout/DetailsLayoutItem";
import { useQuery } from "@tanstack/react-query";
import { fetchAppointmentById } from "@/services/appointment.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import { DateTime } from "luxon";
import { formatDate, formatTime } from "@/utils/date";
import { formatFee } from "@/utils/currency";

interface Props {
  appointmentId: string;
}

const PreAppointmentDetails = (props: Props) => {
  const { appointmentId } = props;

  const details = useQuery({
    queryKey: ["appointment", appointmentId],
    queryFn: () => fetchAppointmentById(appointmentId),
    enabled: Boolean(appointmentId),
  });

  const goToRoute = () => {
    router.push({
      pathname: ApplicationRoutes.PAYEMENTS.INDEX,
      params: { id: appointmentId as string, appointmentId },
    });
  };


  if (details?.isPending) {
    return <FullScreenLoader hideLoadingText heading="" size="small" />;
  }

  if (details?.isError) {
    return (
      <ErrorFallback
        message={
          details?.error.message ||
          "An error occurred while fetching appointment details"
        }
      />
    );
  }

  // Render appointment details
  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <DetailsLayoutItem
          label="Date"
          value={formatDate(details?.data?.appointmentDate || "")}
        />
        <DetailsLayoutItem
          label="Time"
          value={formatTime(details?.data?.appointmentDate || "")}
        />
        <DetailsLayoutItem
          label="Description"
          value={details?.data?.notes || "No description included"}
        />
        <DetailsLayoutItem
          label="Consultation Fee"
          value={formatFee(details?.data?.fee || 0)}
        />
      </View>
      <Button
        text="Select Payment Method"
        onPress={goToRoute}
        extraStyles={styles.button}
      />
    </View>
  );
};

export default PreAppointmentDetails;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  details: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  button: {
    marginTop: "90%",
  },
  detailsContainer: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    padding: 16,
    gap: 12,
    borderRadius: 12,
  },
});
