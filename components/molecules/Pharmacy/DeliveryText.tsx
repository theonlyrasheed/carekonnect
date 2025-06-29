import { View, Text, TextStyle, StyleSheet } from "react-native";
import React from "react";
import { ViewStyle } from "react-native";

interface Props {
  icon: React.ReactNode;
  text: string;
  wrapperStyle?: ViewStyle;
  textStyle?: TextStyle;
}
const DeliveryText = (props: Props) => {
  return (
    <View style={[styles.container, props.wrapperStyle]}>
      {props.icon}
      <Text style={[styles.text, props.textStyle]}>{props.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  text: {},
});

export default DeliveryText;
