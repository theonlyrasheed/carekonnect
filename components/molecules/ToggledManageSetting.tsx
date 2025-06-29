import { View, Text, Switch, StyleSheet, ViewStyle } from "react-native";
import React from "react";
import IconContainer from "../atoms/IconContainer";
import { Colors } from "@/constants/Colors";

interface ToggledManageSettingProps {
  svg: React.ReactNode;
  text: string;
  wrapperStyle?: ViewStyle;
  contentStyle?: ViewStyle;
  isEnabled: boolean;
  toggleSwitch: () => void;
}

const ToggledManageSetting = (props: ToggledManageSettingProps) => {
  return (
    <View style={[styles.container, props.wrapperStyle]}>
      <View style={[styles.content, props.contentStyle]}>
      <IconContainer SvgIcon={props.svg} style={styles.iconContainer} />
      <Text>{props.text}</Text>
      </View>
      <Switch onValueChange={props.toggleSwitch} value={props.isEnabled} />
    </View>
  );
};

export default ToggledManageSetting;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
    gap: 10,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  iconContainer: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    padding: 10,
  },
});
