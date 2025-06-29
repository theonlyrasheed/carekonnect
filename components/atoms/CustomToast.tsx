import { Colors } from "@/constants/Colors";
import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface CustomToastProps {
  text1: string;
  text2?: string;
  variant: "success" | "error";
}
const CustomToast = (props: CustomToastProps) => {
  return (
    <View style={[styles.toastContainer]}>
      <Text
        style={[
          props.variant === "error" && styles.toastErrorText,
          props.variant === "success" && styles.toastSuccessText,
        ]}
      >
        {props.text1}
      </Text>
      {props.text2 && <Text style={styles.toastSubText}>{props.text2}</Text>}
    </View>
  );
};

const sharedToastTextStyles = {
  fontWeight: "600",
  fontSize: 16,
} as const;

const styles = StyleSheet.create({
  toastContainer: {
    flexDirection: "column",
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 10,
    width: "90%",
    backgroundColor: Colors.OTHERS.EVERLASTING_ICE,
    borderWidth: 1,
    borderColor: Colors.OTHERS.DELICATE_SAPLING,
  },
  toastSuccessText: {
    color: Colors.GREEN.EIGHT,
    ...sharedToastTextStyles,
  },
  toastErrorText: {
    color: Colors.RED.SEVEN,
    ...sharedToastTextStyles,
  },
  toastSubText: {
    color: Colors.OTHERS.FISH_BOY,
    fontSize: 14,
  },
});
export default CustomToast;
