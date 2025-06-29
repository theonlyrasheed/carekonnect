import { View, Text, ViewStyle, TextStyle } from "react-native";
import React from "react";
import { MaterialIcons } from "@expo/vector-icons";

interface Props {
  isSelected: boolean;
  size?: number;
  styles?: TextStyle;
}

const RadioButton = (props: Props) => {
  return (
    <MaterialIcons
      name={
        props.isSelected ? "radio-button-checked" : "radio-button-unchecked"
      }
      size={props.size || 24}
      style={props.styles}
    />
  );
};

export default RadioButton;
