import { View, Text, StyleSheet, ViewStyle } from "react-native";
import React from "react";
import RateBadgeIcon from "@/assets/icons/RateBadge";
import { Colors } from "@/constants/Colors";
import { title } from "@/constants/defaultValueDataMap";
import { ScaledSheet } from "react-native-size-matters";

interface Props {
  title: string | number;
  subTitle: string;
  variant: "green" | "lightGreen" | "blue";
  wrapperStyle?: ViewStyle;
}
const RateCard = (props: Props) => {
  return (
    <View
      style={[
        styles.container,
        props.variant === "green" && styles.green,
        props.variant === "lightGreen" && styles.lightGreen,
        props.variant === "blue" && styles.blue,
        props.wrapperStyle,
      ]}
    >
      <RateBadgeIcon style={styles.icon} />
      <Text style={styles.title}>{props.title}</Text>
      <Text style={styles.subTitle}>{props.subTitle}</Text>
    </View>
  );
};

export default RateCard;

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    borderRadius: 8,
    padding: 16,
  },
  green: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
  },
  lightGreen: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  blue: {
    backgroundColor: Colors.OTHERS.COLD_BLOODED,
  },
  icon: {
    marginBottom: 8,
  },
  title: {
    color: Colors.light.text,
    fontSize: '13@ms',
    fontWeight: "700",
    marginBottom: 8,
  },
  subTitle: {
    color: Colors.GREEN.ELEVEN,
    fontSize: 11,
    fontWeight: "500",
  },
});
