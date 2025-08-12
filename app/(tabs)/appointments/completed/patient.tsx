import {
  StyleSheet,
  ScrollView,
  View,
  Dimensions,
  Pressable,
  Alert,
  RefreshControl,
  Text,
} from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import AppointmentDetailsTemplate from "@/components/templates/appointments/AppointmentDetails";
import LeaveReviewButton from "@/components/atoms/Appointments/LeaveReviewButton";
import { ContainerScrollView, ThemedView } from "@/components/ThemedView";
import {
  router,
  useGlobalSearchParams,
  useLocalSearchParams,
} from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAppointmentById } from "@/services/appointment.service";
import EmptyFallback from "@/components/global/EmptyFallback";
import ApplicationRoutes from "@/config/routes";
import Button from "@/components/global/Button";
import * as WebBrowser from "expo-web-browser";
import { hasAppointmentStart } from "@/libs/hasAppointmentStart";
import SelectDate from "@/components/molecules/Doctors/SelectDate";
import RescheduleModal from "../../../../components/organisms/Appointments/RescheduleModal";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import { IAppointmentStatus } from "@/interfaces/appointments";
import CancelAppointment from "@/components/organisms/Appointments/CancelAppointment";
import { IUser } from "@/interfaces/user-account";
import PatientCard from "@/components/molecules/Appointments/PatientCard";
import DoctorAppointmentDetailsTemplate from "@/components/templates/appointments/doctor/appointment-details";

const { width } = Dimensions.get("window");

const AppointmentDetails = () => {
  const globalSearch = useLocalSearchParams();
  const [id, setId] = React.useState(globalSearch?.id);
  const [reschedule, setReschedule] = React.useState(false);
  const [openCancelAppointmentModal, setOpenCancelAppointmentModal] =
    React.useState(false);

  const appointment = useQuery({
    queryKey: ["fetchAppointmentById:" + id],
    queryFn: async () => fetchAppointmentById(id as string),
  });

  const status = appointment.data?.status;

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

  const patient = appointment?.data?.user as IUser;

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
            {status?.toLowerCase() !== "completed" && (
              <PatientCard patient={patient} />
            )}

            <CancelAppointment
              openModal={openCancelAppointmentModal}
              setOpenModal={setOpenCancelAppointmentModal}
              appointmentId={id as string}
              firstname={patient?.firstName}
              lastname={patient?.lastName}
            />
            <View style={styles.container}>
              <DoctorAppointmentDetailsTemplate
                {...appointment.data}
                status={status as IAppointmentStatus}
              />
            </View>
          </>
        ) : null}

        {/* {status?.toLowerCase() === "pending" && (
              <View
                style={{
                  padding: 20,
                  flexDirection: "row",
                  justifyContent: "center",
                  marginHorizontal: "auto",
                }}
              >
                <Button
                  extraStyles={styles.button}
                  onPress={() => {
                    router.push({
                      pathname: ApplicationRoutes.DOCTORS.MAKE_PAYMENT,
                      params: {
                        id: id as string,
                      },
                    });
                  }}
                >
                  Pay for Consultation
                </Button>
              </View>
            )} */}

        {/* {status?.toLowerCase() === "completed" && <LeaveReviewButton />} */}

        {!reschedule && status?.toLowerCase() === "upcoming" && (
          <View style={{ padding: 20 }}>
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

            <Button
              text="Reschedule Appointment"
              variant="secondary"
              onPress={() => setReschedule(true)}
              extraStyles={styles.button}
            />
          </View>
        )}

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
