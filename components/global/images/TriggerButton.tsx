import { Colors } from "@/constants/Colors";
import { ReactNode } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

interface TriggerButtonProps {
  onPress: () => void;
  children: ReactNode;
}

const TriggerButton = ({ onPress, children }: TriggerButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
});

export default TriggerButton;
