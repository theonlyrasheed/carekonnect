import { View, Text } from "react-native";
import React from "react";

interface Props {
  space?: number;
}
const Spacer = (props: Props) => {
  return (
    <View
      style={{
        marginBottom: props.space || 50,
      }}
    />
  );
};

export default Spacer;
