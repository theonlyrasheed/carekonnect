import { StyleSheet, Text, View, ViewStyle } from "react-native";
import React from "react";
import StatusBadge from "@/components/global/StatusBadge";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";

type BenefitCardProps = {
  text: string;
  date?: string;
  status: "Approved" | "Approval in progress" | "Request Approval";
  type: "not-covered" | "approved";
  textContainerStyles?: ViewStyle;
};

const BenefitCard = (props: BenefitCardProps) => {
  return (
    <View style={styles.container}>
      <View style={[styles.textContainer, props?.textContainerStyles]}>
        <Text style={styles.text}>
          {props?.type == "approved"
            ? `Consultation with Dr. ${props?.text}`
            : props?.text}
        </Text>
        {props?.type == "approved" && (
          <Text style={styles.text}>{props.date}</Text>
        )}
      </View>

      {props.type !== "not-covered" && (
        <StatusBadge
          text={props?.status}
          backgroundColor={
            props?.status == "Request Approval"
              ? Colors.OTHERS.BASILISK_LIZARD
              : props?.status == "Approval in progress"
                ? Colors.OTHERS.COLD_BLOODED
                : Colors.OTHERS.GREAT_JOY
          }
        />
      )}
    </View>
  );
};

export default BenefitCard;

const styles = StyleSheet.create({
  container: {
    minHeight: 80,
    paddingHorizontal: 8,
    flexDirection: "row",
    borderRadius: 12,
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.OTHERS.GREAT_JOY,
    backgroundColor: "white",
    gap: 10,
  },
  textContainer: {
    alignItems: "flex-start",
    gap: 5,
    width: "55%",
  },
  text: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.TWILIGHT_ZONE,
  },
});
