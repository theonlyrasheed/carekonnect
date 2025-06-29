import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { StyleSheet } from "react-native";
import DetailsLayout from "@/components/global/DetailsLayout";
import { DateTime } from "luxon";

const HMOPaymentSuccessful = () => {
  const params = useLocalSearchParams();
  
  const details = [
    {
      label: "Date",
      value: DateTime.now().minus({ minute: 2}).toLocaleString(DateTime.DATE_MED),
    },
    {
      label: "Time",
      value: DateTime.now().minus({ minute: 2}).toLocaleString(DateTime.TIME_SIMPLE),
    },
    {
      label: "Description",
      value:
        "I am having chronic headache for days now, and I’ve tried different prescriptions.",
    },
    {
      label: "Amount",
      value: "N10,000",
    },
  ];
  return (
    <CustomSafeArea>
      <SuccessScreen
        successMesssageHeading="Payment Successful!"
        successMesssageBody="Your request has been submitted and forwarded to the
expert. A notification will be sent to you once an
update is made."
        buttonText="Check Appointment"
        nextFunc={() =>
          router.replace({ pathname: ApplicationRoutes.TABS.APPOINTMENTS.APPOINTMENT_DETAILS, params: {
            id: params.appointmentId || params?.id
          } as any})
        }
        secondbuttonText="Download Receipt"
        secondButtonFunc={() => console.log("Download Receipt")}
      >
        <DetailsLayout items={details} extraStyles={styles.details} />
      </SuccessScreen>
    </CustomSafeArea>
  );
};

export default HMOPaymentSuccessful;

const styles = StyleSheet.create({
  details: {
    backgroundColor: "#fff",
  },
});
