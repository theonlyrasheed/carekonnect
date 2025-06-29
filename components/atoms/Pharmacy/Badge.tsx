import { View, Text } from "react-native";
import React from "react";
import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";

interface Props {
  text: string;
}
const Badge = (props: Props) => {
  return <Text style={styles.badge}>{props.text}</Text>;
};

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    backgroundColor: Colors.OTHERS.SUCCULENT_GARDEN,
    borderRadius: 8,
  },
});

export default Badge;
