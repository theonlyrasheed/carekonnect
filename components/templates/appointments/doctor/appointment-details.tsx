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

type AppointmentDetailsProps = {
  status: IAppointmentStatus;
  [key: string]: any;
};

const DoctorAppointmentDetailsTemplate = (props: AppointmentDetailsProps) => {
  const { status, ...appointment } = props;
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

  return (
    <View>
      <PatientCard patient={patient} />
      <TouchableOpacity>
        <Text style={styles.reviewButton}>Leave a Review</Text>
      </TouchableOpacity>
      <ScreenSection
        sectionTitle=""
        titleStyles={{ ...TextStyles.BODY.LG, fontWeight: "700" }}
        containerStyles={{ gap: 8 }}
      >
        <AppointmentDetailsBox data={data} />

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
      </ScreenSection>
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
});
