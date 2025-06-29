import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import ScreenSection from "@/components/global/ScreenSection";
import { RelativePathString } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import TextStyles from "@/constants/TextStyles";
import DescriptiveArrowNavigator from "@/components/global/DescriptiveArrowNavigator";
import { IAppointmentStatus } from "@/interfaces/appointments";

const LabAndPrescriptions = ({
  appointmentStatus,
}: {
  appointmentStatus: IAppointmentStatus;
}) => {
  return (
    <ScreenSection
      sectionTitle="Lab and Prescriptions"
      titleStyles={{ ...TextStyles.BODY.LG, fontWeight: "700" }}
      containerStyles={{ gap: 8 }}
    >
      <View style={styles.container}>
        <DescriptiveArrowNavigator
          title={
            appointmentStatus == "upcoming"
              ? "View and Purchase your Prescriptions"
              : "View your Prescriptions"
          }
          description={
            appointmentStatus === "completed"
              ? null
              : "Review your medications and purchase them"
          }
          href={
            appointmentStatus == "completed"
              ? (ApplicationRoutes.PRESCRIPTIONS
                  .COMPLETED_PRESCRIPTIONS as RelativePathString)
              : (ApplicationRoutes.PRESCRIPTIONS
                  .PRESCRIPTIONS_TO_BUY as RelativePathString)
          }
        />
        <DescriptiveArrowNavigator
          title={
            appointmentStatus == "upcoming"
              ? "View and Book your Lab Tests"
              : "View your Lab Tests & Results"
          }
          description={
            appointmentStatus === "completed"
              ? null
              : "View and schedule your lab appointments"
          }
          href={
            appointmentStatus == "completed"
              ? (ApplicationRoutes.LAB_TESTS
                  .COMPLETED_TESTS as RelativePathString)
              : (ApplicationRoutes.LAB_TESTS
                  .TESTS_TO_TAKE as RelativePathString)
          }
        />
      </View>
    
    </ScreenSection>
  );
};

export default LabAndPrescriptions;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    padding: 16,
    gap: 12,
    borderRadius: 12,
  },
});
