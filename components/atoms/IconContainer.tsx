import { View, Text, StyleSheet, StyleProp, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";

interface IconContainerProps {
  SvgIcon: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}
const IconContainer = (props: IconContainerProps) => {
  return <View style={[styles.container, props.style]}>{props.SvgIcon}</View>;
};

export default IconContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    padding: 3,
    maxHeight: 40,
    maxWidth: 40,
    minHeight: 40,
    minWidth: 40,
    aspectRatio: 1,
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
});
