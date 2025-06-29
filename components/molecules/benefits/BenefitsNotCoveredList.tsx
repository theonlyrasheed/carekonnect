import { StyleSheet, Text, View } from "react-native";
import React from "react";
import BenefitCard from "@/components/atoms/Benefits/BenefitCard";

const items = [
  {
    text: "Computed Tomography Scan, CT scan",
    status: "Request Approval",
  },
  {
    text: "Echocardiography, Echo",
    status: "Request Approval",
  },
  {
    text: "Syphilis screening",
    status: "Approval in progress",
  },
  {
    text: "Hepatitis C Screening",
    status: "Request Approval",
  },
];

const BenefitsNotCoveredList = () => {
  return (
    <View style={styles.container}>
      {items.map((item, i) => {
        return (
          <BenefitCard
            text={item.text}
            status={
              item.status as
                | "Approved"
                | "Approval in progress"
                | "Request Approval"
            }
            type="not-covered"
            key={i}
          />
        );
      })}
    </View>
  );
};

export default BenefitsNotCoveredList;

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 12,
  },
});
