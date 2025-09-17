import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentDetailsBox from "@/components/organisms/Appointments/AppointmentDetailsBox";
import DoctorsComment from "@/components/molecules/Appointments/DoctorsComment";
import PatientDiagnosis from "@/components/molecules/Appointments/PatientDiagnosis";
import LabAndPrescriptions from "@/components/organisms/Appointments/LabAndPrescriptions";
import JoinConsultation from "@/components/atoms/Appointments/JoinConsultation";
import TextStyles from "@/constants/TextStyles";

import { DateTime } from "luxon";
import { IUser } from "@/interfaces/user-account";
import { IAppointmentApi, IDoctorUser } from "@/interfaces/doctors";
import { formatCurrency } from "@/utils/currency";
import { IAppointmentStatus } from "@/interfaces/appointments";

type AppointmentDetailsProps = {
  status: IAppointmentStatus;
  appointment: IAppointmentApi;
  isLoading: boolean;
};

const AppointmentDetailsTemplate = (props: AppointmentDetailsProps) => {
  const { status, appointment, isLoading } = props;
  const startDate = DateTime.fromISO(appointment?.appointmentStartAt).toUTC();
  const date = startDate.toLocaleString(DateTime.DATE_MED);
  const time = startDate.toLocaleString(DateTime.TIME_SIMPLE);

  const patient = appointment?.user as IUser;
  const doctor = appointment?.doctor;
  const doctorFirst = doctor?.users?.firstName || "";
  const doctorLast = doctor?.users?.lastName || "";
  const doctorName = `${doctorFirst} ${doctorLast}`.trim();

  const data = {
    appointmentRef: appointment?.id
      ?.split("-")
      ?.at(-1)
      ?.toString()
      .toUpperCase(),
    doctorName,
    clinicName: doctor?.clinicName || `${doctorName} services`,
    PatientName:
      `${patient?.firstName || ""} ${patient?.lastName || ""}`.trim(),
    date,
    time,
    consultationType: "Virtual Consultation",
    " ": " ",
    "  ": "  ",
    Amount: formatCurrency(appointment?.fee || 0),
  };

  return (
    <View style={styles.container}>
      <ScreenSection
        sectionTitle='Appointment Details'
        titleStyles={{ ...TextStyles.BODY.LG, fontWeight: "700" }}
        containerStyles={{ gap: 8 }}
      >
        <AppointmentDetailsBox data={data} />
      </ScreenSection>
      <ScreenSection
        sectionTitle='Patient Notes'
        titleStyles={{ ...TextStyles.BODY.LG, fontWeight: "700" }}
        containerStyles={{ gap: 8 }}
      >
        <AppointmentDetailsBox
          textRightStyles={{ fontWeight: "600", maxWidth: "100%" }}
          showKeys={false}
          data={{ description: appointment?.notes }}
        />
      </ScreenSection>
      {status?.toLowerCase() === "completed" && (
        <>
          <DoctorsComment />
          <PatientDiagnosis />
          <LabAndPrescriptions appointmentStatus={status} />
          <View
            style={{
              marginBottom: 100,
            }}
          />
        </>
      )}

      {status?.toLowerCase() === "ongoing" && (
        <JoinConsultation appointment={appointment} isLoading={isLoading} />
      )}
    </View>
  );
};

export default AppointmentDetailsTemplate;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 24,
    justifyContent: "flex-start",
  },
});
