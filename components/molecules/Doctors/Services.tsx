import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { ViewStyle } from "react-native";
import { Colors } from "@/constants/Colors";

interface Props {
  service: string;
  wrapperStyle?: ViewStyle;
}

const DoctorServices = (props: Props) => {
  return (
    <View style={[styles.container, props.wrapperStyle]}>
      <MaterialIcons name="circle" size={5}/>
      <Text style={styles.text}>{props.service}</Text>
    </View>
  );
};

export default DoctorServices;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  text: {
    color: Colors.light.text,
  },
});
