import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from "expo-router";
import React from "react";

interface AvatarProps {
  uri?: string;
}
const Avatar: React.FC<AvatarProps> = (props) => {
  return (
    <Link href="/(tabs)/account">
      <Image
        source={
          props.uri ? { uri: props.uri } : require("@/assets/user-avatar.png")
        }
        style={styles.image}
      />
    </Link>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  image: {
    height: 24,
    width: 24,
    borderRadius: 50,
  },
});
