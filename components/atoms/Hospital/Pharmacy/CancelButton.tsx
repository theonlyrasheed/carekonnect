import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import Entypo from '@expo/vector-icons/Entypo';

interface Props {
  wrapperStyle?: ViewStyle
  onCancel?: () => void;
  isCancelled?: boolean;
}

const CancelButton = (props: Props) => {
  return (
    <TouchableOpacity
      onPress={props.onCancel}
      style={[
        styles.button,
        props.wrapperStyle,
      ]}
    >
        <>
            <Entypo name="cross" size={14} color={Colors.OTHERS.HEARTWARMING} />
            <Text style={styles.text}>Cancel</Text>
        </>
    </TouchableOpacity>
  );
};

export default CancelButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 32,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.OTHERS.HEARTWARMING,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  addToCartBtn: {
    backgroundColor: Colors.OTHERS.ENOKI,
  },
  addedToCartBtn: {
    backgroundColor: Colors.OTHERS.DRUID_GREEN,
  },
  text: {
    fontSize: 10,
    color: Colors.OTHERS.HEARTWARMING,
  },
});
