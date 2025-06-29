import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";

interface Props {
  wrapperStyle?: ViewStyle;
  onPress: () => void;
}
const AddMore = (props: Props) => {
  return (
    <TouchableOpacity
      style={[styles.container, props.wrapperStyle]}
      onPress={props.onPress}
    >
      <AntDesign name="plus" size={24} style={styles.icon} />
      <Text style={styles.text}>Add More</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: {
    color: Colors.GREEN.ELEVEN,
  },

  text: {
    color: Colors.GREEN.ELEVEN,
    fontSize: 16,
  },
});

export default AddMore;
