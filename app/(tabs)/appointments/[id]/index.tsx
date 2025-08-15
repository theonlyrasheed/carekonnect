import {
  StyleSheet,
  ScrollView,
  View,
  Dimensions,
  RefreshControl,
} from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import { ThemedView } from "@/components/ThemedView";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAppointmentById } from "@/services/appointment.service";
import EmptyFallback from "@/components/global/EmptyFallback";
import Button from "@/components/global/Button";
import RescheduleModal from "../../../../components/organisms/Appointments/RescheduleModal";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import { IAppointmentStatus } from "@/interfaces/appointments";
import DoctorAppointmentDetailsTemplate from "@/components/templates/appointments/doctor/appointment-details";

const { width } = Dimensions.get("window");

const AppointmentDetails = () => {
  const globalSearch = useLocalSearchParams();
  const [id, setId] = React.useState(globalSearch?.id);
  const [reschedule, setReschedule] = React.useState(false);

  const appointment = useQuery({
    queryKey: ["fetchAppointmentById:" + id],
    queryFn: async () => fetchAppointmentById(id as string),
  });

  const baseStatus = appointment.data?.status;
  const docStatus = appointment.data?.doctorStatus;
  const status =
    docStatus?.toLowerCase() === "pending" ? "pending" : baseStatus;

  React.useEffect(() => {
    setId(globalSearch?.id);
    return () => {
      setId("");
    };
  }, [globalSearch?.id]);

  if (!id) {
    return (
      <EmptyFallback
        title={`This Appointment currently not available.`}
        message={`
            This Appointment currently not available..
            `}
        messageStyle={{ fontSize: 15, width: width - 100 }}
      />
    );
  }

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={appointment.isRefetching}
            onRefresh={appointment.refetch}
          />
        }
      >
        {appointment?.data ? (
          <>
            <View style={styles.container}>
              <DoctorAppointmentDetailsTemplate
                {...appointment.data}
                status={status as IAppointmentStatus}
              />
            </View>
          </>
        ) : null}

        <View style={{ padding: 20 }}>
          {docStatus === "pending" && (
            <Button
              text="Accept"
              onPress={() => setReschedule(false)}
              extraStyles={[
                styles.button,
                {
                  marginBottom: 10,
                },
              ]}
            />
          )}

          {(baseStatus?.toLowerCase() === "upcoming" ||
            baseStatus?.toLowerCase() === "reschedule") && (
            <Button
              text="Reschedule Appointment"
              variant="secondary"
              onPress={() => setReschedule(true)}
              extraStyles={styles.button}
            />
          )}
        </View>

        <RescheduleModal
          visible={reschedule && status?.toLowerCase() === "upcoming"}
          onClose={() => setReschedule(false)}
          appointment={appointment.data || null}
          onRescheduleComplete={() => {
            setReschedule(false);
            appointment.refetch();
          }}
        />

        {!appointment.isPending && !appointment?.data && (
          <EmptyFallback
            title={`This Appointment currently not available.`}
            message={`
                  This Appointment currently not available..
                  `}
            messageStyle={{ fontSize: 15, width: width - 100 }}
          />
        )}
        {appointment.isPending && (
          <FullScreenLoader
            heading=""
            hideLoadingText
            size="small"
            loadingText=""
          />
        )}

        <ThemedView style={{ paddingBottom: 300 }} />
      </ScrollView>
    </CustomSafeArea>
  );
};

export default AppointmentDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 0,
    paddingVertical: 22,
  },
  button: {
    maxWidth: "80%",
    alignSelf: "center",
  },
});
