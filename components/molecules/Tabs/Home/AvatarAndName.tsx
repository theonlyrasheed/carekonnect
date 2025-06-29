import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Avatar from "@/components/global/Avatar";
import TextStyles from "@/constants/TextStyles";
import useAuthStore from "@/store/zustand/auth.zustand";
import { truncateString } from "@/utils/util";
import InitialsAvatar from "@/components/global/InitialsAvatar";

const AvatarAndName = () => {
  return (
    <GetAvatarAndName />
  );
};
const GetAvatarAndName = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  return (
    <View style={styles.avatarAndNameContainer}>
      {/* <View style={{width: 14}}/> */}
      {currentUser?.avatarUrl ? (
        <Avatar uri={currentUser?.avatarUrl} />
      ) : (
        <InitialsAvatar
          size={30}
          rounded
          firstName={currentUser?.firstName}
          lastName={currentUser?.lastName}
        />
      )}
      <Text style={styles.name}>Hi, {currentUser?.firstName}</Text>
    </View>
  );
};

export default AvatarAndName;

const styles = StyleSheet.create({
  avatarAndNameContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  name: {
    ...TextStyles.HEADING.SM,
    fontWeight: "500",
  },
});
