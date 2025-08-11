import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentDetailsBox from "@/components/organisms/Appointments/AppointmentDetailsBox";
import TextStyles from "@/constants/TextStyles";
import { formatCurrency } from "@/utils/currency";
import { DateTime } from "luxon";
import { IAppointmentStatus } from "@/interfaces/appointments";
import { IUser } from "@/interfaces/user-account";
import PatientCard from "@/components/molecules/Appointments/PatientCard";
import { Colors } from "@/constants/Colors";
import Button from "@/components/global/Button";
import JoinConsultation from "@/components/atoms/Appointments/JoinConsultation";
import RescheduleModal from "@/components/organisms/Appointments/RescheduleModal";
import RescheduleNotAllowedModal from "@/components/organisms/Appointments/RescheduleNotAllowedModal";
import CancelAppointment from "@/components/organisms/Appointments/CancelAppointment";
import { router } from "expo-router";
import ApplicationRoutes, { APP_ROUTES } from "@/config/routes";
import { updateDoctorStatus } from "@/services/appointment.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import PatientReview from "./patient-review";

type AppointmentDetailsProps = {
  status: IAppointmentStatus;
  [key: string]: any;
};

const DoctorAppointmentDetailsTemplate = (props: AppointmentDetailsProps) => {
  const { status, ...appointment } = props;
  const statusLc = (status || "").toLowerCase();
  const [openReschedule, setOpenReschedule] = React.useState(false);
  const [openRescheduleBlocked, setOpenRescheduleBlocked] = React.useState(false);
  const [openCancel, setOpenCancel] = React.useState(false);
  const startDate = DateTime.fromISO(appointment?.appointmentStartAt).toUTC();
  const date = startDate.toLocaleString(DateTime.DATE_MED);
  const time = startDate.toLocaleString(DateTime.TIME_SIMPLE);

  const patient = appointment?.user as IUser;
  const doctorDetailsId = appointment?.doctor?.id;

  const data = {
    PatientName:
      `${patient?.firstName || ""} ${patient?.lastName || ""}`.trim(),
    "appointment ID": appointment?.id
      ?.split("-")
      ?.at(-1)
      ?.toString()
      .toUpperCase(),
    "appointment Type": "Virtual Consultation",
    date,
    time,
    description: appointment?.notes || "",
    Amount: formatCurrency(appointment?.fee || 0),
  };

  const isCompleted = statusLc === "completed";
  const isUpcoming = statusLc === "upcoming";
  const isRescheduled = statusLc === "rescheduled";
  const isOngoing = statusLc === "ongoing";
  const isCancelled = statusLc === "cancelled";
  const queryClient = useQueryClient();
  const apptId = appointment?.id as string;
  const acceptMutation = useMutation({
    mutationFn: updateDoctorStatus,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["fetchAppointmentById:" + apptId],
      });
      console.log("yayyy");
    },
  });

  const renderTopActions = () => {
    if (isCompleted) {
      return <PatientReview userId={(doctorDetailsId as string) || ""} />;
    }

    if (isUpcoming || isRescheduled) {
      return (
        <CancelAppointment
          openModal={openCancel}
          setOpenModal={setOpenCancel}
          appointmentId={(appointment as any)?.id as string}
        />
      );
    }
    return null;
  };

  return (
    <View>
      <PatientCard patient={patient} />
      {renderTopActions()}
      <ScreenSection
        sectionTitle=""
        titleStyles={{ ...TextStyles.BODY.LG, fontWeight: "700" }}
        containerStyles={{ gap: 8 }}
      >
        <AppointmentDetailsBox data={data} />

        {isCompleted && (
          <View style={styles.secondaryActions}>
            <Button
              text="Create Prescription"
              extraStyles={{ marginBlock: 20 }}
              onPress={() =>
                router.push({
                  pathname: ApplicationRoutes.PRESCRIPTIONS.CREATE,
                  params: {
                    userId: (patient?.id as string) || "",
                    appointmentId: (appointment as any)?.id as string,
                  },
                })
              }
            />
            <Button
              text="Add Notes"
              variant="secondary"
              onPress={() =>
                router.push({
                  pathname: APP_ROUTES.NOTES.CREATE,
                  params: { appointmentId: apptId, patientId: (patient?.id as string) || "" },
                })
              }
            />
          </View>
        )}
      </ScreenSection>

      {isCancelled && (
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Button
            text="Go Back"
            variant="secondary"
            onPress={() => router.back()}
          />
        </View>
      )}
      {isOngoing && (
        <View style={styles.actionsRow}>
          <JoinConsultation {...appointment} />
        </View>
      )}
      {(isRescheduled || isUpcoming) && (
        <View style={styles.actionsRow}>
          <Button
            text="Accept Appointment"
            onPress={async () => {
              if (acceptMutation.isPending) return;
              await acceptMutation.mutateAsync({
                appointmentStatus: "accepted",
                id: apptId,
              });
            }}
            disabled={acceptMutation.isPending}
          />
          <Button
            text="Reschedule Appointment"
            variant="secondary"
            onPress={() => {
              const now = DateTime.utc();
              const hoursDiff = startDate.diff(now, "hours").hours || 0;
              if (hoursDiff < 24) {
                setOpenRescheduleBlocked(true);
                return;
              }
              setOpenReschedule(true);
            }}
          />
        </View>
      )}

      {/* Modals */}
      <RescheduleModal
        visible={openReschedule && (isUpcoming || isRescheduled)}
        onClose={() => setOpenReschedule(false)}
        appointment={(appointment as any) || null}
        onRescheduleComplete={() => setOpenReschedule(false)}
      />
      <RescheduleNotAllowedModal
        visible={openRescheduleBlocked}
        onClose={() => setOpenRescheduleBlocked(false)}
      />
    </View>
  );
};

export default DoctorAppointmentDetailsTemplate;

const styles = StyleSheet.create({
  // reviewButton: {
  //   color: Colors.GREEN.ELEVEN,
  //   marginTop: 12,
  //   marginBottom: 12,
  //   textAlign: "right",
  //   textDecorationStyle: "solid",
  //   textDecorationLine: "underline",
  // },
  actionsRow: {
    gap: 12,
    paddingHorizontal: 20,
    marginBlock: 12,
    marginTop: 40,
  },
  secondaryActions: {
    marginTop: 50,
    paddingHorizontal: 20,
  },
});
