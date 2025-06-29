import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";

interface TitleTextProps {
  title: string;
}

const TitleText = (props: TitleTextProps) => {
  return <Text style={styles.title}>{props.title}</Text>;
};

export default TitleText;

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.GREEN.ELEVEN,
    marginBottom: 12,
  },
});
