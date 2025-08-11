import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import TextStyles from "@/constants/TextStyles";
import { Colors } from "@/constants/Colors";
import { Href, RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { IAppointmentStatus } from "@/interfaces/appointments";
const { width } = Dimensions.get("screen");

interface Props {
  id: string;
  hospitalName: string;
  appointmentDate: string;
  doctorName: string;
  appointmentStatus: IAppointmentStatus;
  paymentStatus: IAppointmentStatus;
  useFullWidth?: boolean;
  tagText?: string;
}
const AppointmentCard = ({
  id,
  hospitalName,
  appointmentDate,
  doctorName,
  appointmentStatus,
  paymentStatus,
  useFullWidth = false,
  tagText,
}: Props) => {
  const navigateToDetails = () =>
    router.push({
      pathname: ApplicationRoutes.TABS.APPOINTMENTS
        .APPOINTMENT_DETAILS as RelativePathString,
      params: { id },
    });

  const cap = (s?: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
  const extractTime = (s: string) => {
    const match =
      s.match(/\b(\d{1,2}(:\d{2})?\s?(AM|PM))\b/i) ||
      s.match(/\b\d{1,2}:\d{2}\b/);
    return match ? match[0].toUpperCase() : "";
  };
  return (
    <View
      style={[
        styles.container,
        {
          maxWidth: useFullWidth ? "100%" : width - 100,
        },
      ]}
    >
      <Text style={styles.tagText}>{(tagText || hospitalName) as string}</Text>

      <Text style={styles.nameText}>{doctorName}</Text>

      <View style={styles.infoContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.infoText} numberOfLines={1}>
            {`${cap(appointmentStatus)} Appointment`}
            {extractTime(appointmentDate)
              ? ` | ${extractTime(appointmentDate)}`
              : ""}
          </Text>
          <Text style={styles.infoSubText} numberOfLines={1}>
            {appointmentDate}
          </Text>
        </View>

        <Pressable onPress={navigateToDetails} style={styles.viewPill}>
          <Text style={styles.viewPillText}>View</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default AppointmentCard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 16,
    gap: 8,
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
  },
  tagText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.CHINA_GREEN_BLUE,
    marginBottom: 2,
  },
  nameText: {
    ...TextStyles.BODY.LG,
    fontWeight: "700",
    color: Colors.BROWN.SIX,
    marginBottom: 8,
  },
  infoContainer: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  infoText: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.TWILIGHT_ZONE,
  },
  infoSubText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.TWILIGHT_ZONE,
    opacity: 0.9,
    marginTop: 2,
  },
  viewPill: {
    backgroundColor: Colors.OTHERS.DRUID_GREEN,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  viewPillText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.WHITE,
    fontWeight: "600",
  },
});
