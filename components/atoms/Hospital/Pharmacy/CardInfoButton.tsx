import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';

interface Props {
  wrapperStyle?: ViewStyle
  onPress?: () => void;
}

// This is "Info" button for drug card in 'my prescriptions' screen under hospital pharmacy
const InfoButton = (props: Props) => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[
        styles.button,
        props.wrapperStyle,
      ]}
    >
        <>
            <Feather name="info" size={14} color={Colors.GREEN.ELEVEN} />
            <Text style={styles.text}>Info</Text>
        </>
    </TouchableOpacity>
  );
};

export default InfoButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 32,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.GREEN.ELEVEN,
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
    color: Colors.GREEN.ELEVEN,
  },
});
