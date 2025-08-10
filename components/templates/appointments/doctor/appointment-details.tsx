import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentDetailsBox from "@/components/organisms/Appointments/AppointmentDetailsBox";
import TextStyles from "@/constants/TextStyles";
import { formatCurrency } from "@/utils/currency";
import { DateTime } from "luxon";
import { IAppointmentStatus } from "@/interfaces/appointments";
import { IDoctorUser } from "@/interfaces/doctors";
import { IUser } from "@/interfaces/user-account";
import PatientCard from "@/components/molecules/Appointments/PatientCard";
import { Colors } from "@/constants/Colors";
import Button from "@/components/global/Button";
import JoinConsultation from "@/components/atoms/Appointments/JoinConsultation";
import RescheduleModal from "@/components/organisms/Appointments/RescheduleModal";
import CancelAppointment from "@/components/organisms/Appointments/CancelAppointment";
import { router } from "expo-router";

type AppointmentDetailsProps = {
  status: IAppointmentStatus;
  [key: string]: any;
};

const DoctorAppointmentDetailsTemplate = (props: AppointmentDetailsProps) => {
  const { status, ...appointment } = props;
  const statusLc = (status || "").toLowerCase();
  const [openReschedule, setOpenReschedule] = React.useState(false);
  const [openCancel, setOpenCancel] = React.useState(false);
  const startDate = DateTime.fromISO(appointment?.appointmentStartAt).toUTC();
  const date = startDate.toLocaleString(DateTime.DATE_MED);
  const time = startDate.toLocaleString(DateTime.TIME_SIMPLE);

  const patient = appointment?.user as IUser;
  const doctor = appointment?.doctor as {
    users: IDoctorUser;
    [key: string]: any;
  };

  const doctorFirst = doctor?.users?.firstName || "";
  const doctorLast = doctor?.users?.lastName || "";
  const doctorName = `${doctorFirst} ${doctorLast}`.trim();

  console.log("appointment", appointment);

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

  console.log("statusLccc", statusLc);

  return (
    <View>
      <PatientCard patient={patient} />

      {statusLc === "completed" && (
        <TouchableOpacity>
          <Text style={styles.reviewButton}>Leave a Review</Text>
        </TouchableOpacity>
      )}

      {statusLc === "upcoming" ||
        (statusLc === "rescheduled" && (
          <CancelAppointment
            openModal={openCancel}
            setOpenModal={setOpenCancel}
            appointmentId={(appointment as any)?.id as string}
          />
        ))}

      {statusLc === "ongoing" && (
        <View style={styles.actionsRow}>
          <JoinConsultation {...appointment} />
        </View>
      )}
      <ScreenSection
        sectionTitle=""
        titleStyles={{ ...TextStyles.BODY.LG, fontWeight: "700" }}
        containerStyles={{ gap: 8 }}
      >
        <AppointmentDetailsBox data={data} />

        {statusLc === "completed" && (
          <View
            style={{
              marginTop: 50,
            }}
          >
            <Button
              text="Create Prescription"
              extraStyles={{
                marginBlock: 20,
              }}
            />
            <Button text="Add Notes" variant="secondary" />
          </View>
        )}

        {(statusLc === "upcoming" || statusLc === "rescheduled") && (
          <View style={styles.actionsRow}>
            <Button
              text="Accept Appointment"
              onPress={() => {
                /* TODO: wire accept action when API is available */
              }}
            />
            <Button
              text="Reschedule Appointment"
              variant="secondary"
              onPress={() => setOpenReschedule(true)}
            />

            {/* <Button
            text="Cancel Appointment"
            variant="secondary"
            onPress={() => setOpenCancel(true)}
          /> */}
          </View>
        )}
      </ScreenSection>

      {statusLc === "cancelled" && (
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Button
            text="Go Back"
            variant="secondary"
            onPress={() => router.back()}
          />
        </View>
      )}

      {/* Modals */}
      <RescheduleModal
        visible={
          openReschedule &&
          (statusLc === "upcoming" || statusLc === "reschedule")
        }
        onClose={() => setOpenReschedule(false)}
        appointment={(appointment as any) || null}
        onRescheduleComplete={() => setOpenReschedule(false)}
      />
    </View>
  );
};

export default DoctorAppointmentDetailsTemplate;

const styles = StyleSheet.create({
  reviewButton: {
    color: Colors.GREEN.ELEVEN,
    marginTop: 12,
    marginBottom: 12,
    textAlign: "right",
    textDecorationStyle: "solid",
    textDecorationLine: "underline",
  },
  actionsRow: {
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
});
