import {
  View,
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  StyleSheet,
} from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";

interface Props {
  text?: string;
  children?: React.ReactNode;
  isActive?: boolean;
  wrapperStyle?: StyleProp<ViewStyle>;
  onPress?: (text: string | undefined) => void;
}

const AvailabilityTimeCard = (props: Props) => {
  const handlePress = () => {
    if (props.onPress) {
      props.onPress(props.text);
    }
  };

  return (
    <View
      style={[
        styles.container,
        props.isActive && styles.activeContainer,
        props.wrapperStyle,
      ]}
    >
      {props.text && (
        <TouchableOpacity onPress={handlePress} style={styles.touchable}>
          <Text style={[styles.text, props.isActive && styles.activeText]}>
            {props.text}
          </Text>
        </TouchableOpacity>
      )}
      {props.children}
    </View>
  );
};

export default AvailabilityTimeCard;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    elevation: 1,
  },
  activeContainer: {
    backgroundColor: Colors.GREEN.THREE,
    // borderColor: Colors.GREEN.EIGHT,
    // borderWidth: 2,
    // elevation: 3,
  },
  text: {
    color: Colors.light.text,
    fontSize: 12,
    fontWeight: "600",
  },
  activeText: {
    color: Colors.GREEN.EIGHT,
    // fontWeight: "700",
  },
  touchable: {
    // paddingHorizontal: 4,
  },
});
