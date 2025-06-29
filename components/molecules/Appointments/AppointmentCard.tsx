import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import TextStyles from "@/constants/TextStyles";
import { Colors } from "@/constants/Colors";
import StatusBadge from "@/components/global/StatusBadge";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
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
}
const AppointmentCard = ({
  id,
  hospitalName,
  appointmentDate,
  doctorName,
  appointmentStatus,
  paymentStatus,
  useFullWidth = false,
}: Props) => {
  const getStatusColor = () => {
    switch (appointmentStatus) {
      case "ongoing":
        return Colors.OTHERS.CHESTNUT_GREEN;
      case "upcoming":
        return Colors.OTHERS.HORNBLENDE_GREEN;
      default:
        return Colors.OTHERS.COPPER_PYRITE_GREEN;
    }
  };
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: ApplicationRoutes.TABS.APPOINTMENTS
            .APPOINTMENT_DETAILS as RelativePathString,
          params: { id },
        })
      }
    >
      <View
        style={[
          styles.container,
          {
            maxWidth: useFullWidth ? "100%" : width - 100,
          },
        ]}
      >
        <View style={styles.titlesContainer}>
          <Text style={styles.titles}>{hospitalName}</Text>
          {paymentStatus && <Text style={styles.titles}>Payment Status</Text>}
        </View>

        <View style={styles.titlesContainer}>
          <Text style={styles.doctorName}>{doctorName}</Text>

          {paymentStatus && (
            <StatusBadge
              backgroundColor={Colors.OTHERS.COLD_BLOODED}
              text={paymentStatus}
              icon={<AntDesign name="check" size={12} color="black" />}
            />
          )}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.time}>{appointmentDate}</Text>

          <StatusBadge
            backgroundColor={getStatusColor()}
            text={appointmentStatus as any}
            icon={<MaterialIcons name="access-time" size={12} color="white" />}
            textColor="white"
          />
        </View>
      </View>
    </Pressable>
  );
};

export default AppointmentCard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 20,
    gap: 6,
    backgroundColor: "#FFFFFF",
    // maxWidth: width - 100,
  },
  titlesContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titles: {
    ...TextStyles.BODY.SM,
    fontWeight: "500",
    color: "#002020",
  },
  doctorName: {
    ...TextStyles.BODY.LG,
    fontWeight: "600",
  },
  infoContainer: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 4,
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  time: {
    ...TextStyles.BODY.MD,
    color: "#191D16",
    width: "50%",
  },
});
