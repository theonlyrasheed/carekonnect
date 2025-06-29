import { generateAvatarBackgroundColor, getInitials } from "@/utils/general";
import React from "react";
import { View, Text, StyleSheet } from "react-native";


interface Props {
  firstName: string;
  lastName: string;
  size?: number;
  rounded?: boolean;
  square?: boolean;
}
const InitialsAvatar = ({
  firstName,
  lastName,
  size = 80,
  rounded,
  square
}: Props) => {
  const backgroundColor = generateAvatarBackgroundColor(`${firstName} ${lastName}`);
  const initials = getInitials(firstName || 'N/A', lastName || "N/A");

  return (
    <View
      style={[
        styles.avatar,
        { 
          backgroundColor,
          width: square ? "100%" : size, 
          height: size, 
          borderRadius: square ? 0 : (rounded ? 666 : size / 2),
          ...(square && { borderTopEndRadius: 8, borderTopStartRadius: 8 })
        },
      ]}
    >
      <Text style={[styles.text, { fontSize: size / 3 }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});

export default InitialsAvatar;
