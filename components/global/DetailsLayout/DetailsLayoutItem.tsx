import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";
import React from "react";
import TextStyles from "@/constants/TextStyles";

interface Props {
  label: string;
  value: string | number;
  wrapperStyles?: ViewStyle;
  textRightStyles?: TextStyle;
  textLeftStyles?: TextStyle;
  textStyles?: TextStyle;
}

const DetailsLayoutItem = ({ label, value, wrapperStyles, textStyles, textLeftStyles, textRightStyles }: Props) => {
  return (
    <View style={[styles.textContainer, wrapperStyles]}>
      {label && <Text style={[styles.textLeft, textStyles, textLeftStyles]}>{label}</Text>}
      <Text style={[styles.textRight, textStyles, textRightStyles]}>{value}</Text>
    </View>
  );
};

export default DetailsLayoutItem;

const styles = StyleSheet.create({
  textContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textLeft: {
    ...TextStyles.BODY.MD,
    fontWeight: "600",
    maxWidth: "50%",
    textAlign: "left",
  },
  textRight: {
    ...TextStyles.BODY.MD,
    fontWeight: "700",
    maxWidth: "50%",
    textAlign: "right",
  },
});
