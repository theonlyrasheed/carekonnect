import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { ViewStyle } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import RadioButton from "@/components/global/RadioButton";

interface Props {
  title: string;
  description: string;
  description2?: string;
  svg: React.ReactNode;
  wrapperStyles?: ViewStyle;
  isSelected: boolean;
  onSelect: () => void;
}

const PaymentMethod = (props: Props) => {
  return (
    <TouchableOpacity
      onPress={props.onSelect}
      style={[styles.container, props.wrapperStyles]}
    >
      {props.svg}
      <View style={styles.content}>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.description}>{props.description}</Text>
        {props.description2 && (
          <Text style={styles.description}>{props.description2}</Text>
        )}
      </View>
      <View style={styles.radioButton}>
        <RadioButton isSelected={props.isSelected} />
      </View>
    </TouchableOpacity>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "400",
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    fontWeight: "400",
  },
  radioButton: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
});
