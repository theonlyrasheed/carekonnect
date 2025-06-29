import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Pressable } from "react-native";
import CheckIcon from "@/assets/icons/Check";
import { Colors } from "@/constants/Colors";

interface Props {
  initialType?: "online" | "physical";
  onTypeChange?: (type: "online" | "physical") => void;
}

const AppointmentType: React.FC<Props> = ({
  initialType = "online",
  onTypeChange,
}) => {
  const [type, setType] = useState<"online" | "physical">(initialType);

  const handleToggle = (selectedType: "online" | "physical") => {
    if (type !== selectedType) {
      setType(selectedType);
      onTypeChange?.(selectedType);
    }
  };

  return (
    <View style={styles.container}>
      {/* Online Option */}
      <Pressable
        onPress={() => handleToggle("online")}
        style={[
          styles.option,
          styles.online,
          type === "online" && { ...styles.activeType, borderRightWidth: 1 },
        ]}
      >
        {type === "online" && <CheckIcon />}
        <Text style={[styles.text, type === "online" && styles.activeText]}>
          Online
        </Text>
      </Pressable>

      {/* Physical Option */}
      <Pressable
        onPress={() => handleToggle("physical")}
        style={[
          styles.option,
          styles.physical,
          type === "physical" && { ...styles.activeType, borderLeftWidth: 1 },
        ]}
      >
        {type === "physical" && <CheckIcon />}
        <Text style={[styles.text, type === "physical" && styles.activeText]}>
          In-Person
        </Text>
      </Pressable>
    </View>
  );
};

export default AppointmentType;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.OTHERS.SUGAR_PINE,
    borderRadius: 100,
  },
  option: {
    flex: 1,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  online: {
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    borderRightColor: Colors.OTHERS.SUGAR_PINE, // Separate the options visually
  },
  physical: {
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
  },
  activeType: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  text: {
    fontSize: 14,
    color: Colors.OTHERS.NIGHTMARE,
  },
  activeText: {
    fontWeight: "bold",
  },
});
