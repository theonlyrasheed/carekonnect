import { View, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import ArrowLeftIcon from "@/assets/icons/ArrowLeft";
import { Colors } from "@/constants/Colors";
import HamburgerIcon from "@/assets/icons/Hamburger";
import { RelativePathString, router, useRouter } from "expo-router";
import { usePathname, Link } from "expo-router";
import NavIconContainer from "../molecules/NavIconContainer";
import CartIcon from "@/assets/icons/Cart";
import ApplicationRoutes from "@/config/routes";
import CartButtonAndModal from "@/components/navigation/CartButtonAndModal";

export const TopLeftNavIcons = () => {
  const router = useRouter();
  const handleBackPress = () => {
    router.back();
  };

  return (
    <TouchableOpacity
      onPress={handleBackPress}
      hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
    >
      <ArrowLeftIcon
        width={24}
        height={24}
        color={Colors.OTHERS.KYOTO_HOUSE}
        style={{ marginLeft: 10 }}
        onPress={handleBackPress}
      />
    </TouchableOpacity>
  );
};

export const TopRightNavIcons = ({
  onPress,
  enableHitSlop = true,
}: {
  onPress?: () => void;
  enableHitSlop?: boolean;
}) => {
  if (!onPress) return null;
  return (
    <TouchableOpacity
      onPress={onPress}
      {...(enableHitSlop
        ? { hitSlop: { top: 20, bottom: 20, left: 20, right: 20 } }
        : {})}
    >
      <HamburgerIcon
        width={24}
        height={24}
        color={Colors.OTHERS.KYOTO_HOUSE}
        style={{ marginRight: 10 }}
      />
    </TouchableOpacity>
  );
};

export const CartAndHamburgerTopRightIcons = () => {
  const pathname = usePathname();
  return (
    <View style={styles.container}>
      <CartButtonAndModal
        style={{
          alignSelf: "flex-end",
          alignItems: "flex-end",
          width: "100%",
        }}
      />

      {/*<TouchableOpacity onPress={() => console.log("Menu pressed")}>*/}
      {/*  <HamburgerIcon*/}
      {/*    width={24}*/}
      {/*    height={24}*/}
      {/*    color={Colors.OTHERS.KYOTO_HOUSE}*/}
      {/*    style={{ marginRight: 10 }}*/}
      {/*  />*/}
      {/*</TouchableOpacity>*/}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 96,
    height: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconButton: {
    height: 48,
    width: 48,
    justifyContent: "center",
    alignItems: "center",
  },
});
