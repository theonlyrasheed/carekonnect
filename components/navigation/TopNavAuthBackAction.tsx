import { View, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import ArrowLeftIcon from "@/assets/icons/ArrowLeft";
import { Colors } from "@/constants/Colors";
import HamburgerIcon from "@/assets/icons/Hamburger";
import { RelativePathString, router } from "expo-router";
import { usePathname, Link } from "expo-router";
import NavIconContainer from "../molecules/NavIconContainer";
import CartIcon from "@/assets/icons/Cart";
import ApplicationRoutes from "@/config/routes";
import CartButtonAndModal from '@/components/navigation/CartButtonAndModal'
import { ThemedText } from "../atoms/ThemedText";
import { LongArrowLeft } from "@/assets/icons/LongArrowLeft";
import TextStyles from "@/constants/TextStyles";

export const TopNavAuthBackAction = () => {
  const path = usePathname()
  
  const handleBackPress = () => {
    // I am thinking of using pop() instead of back()
    if (router.canGoBack()){
      router.back();
    } else {
      // navigate to onboarding as user just came here for the first time.
      router.push('/')
    }
  };
  const title = generateNavTitle(path as string)
  return (
    <TouchableOpacity
      onPress={handleBackPress}
      hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 30,marginTop: -20, marginLeft: -15, gap: 15}}
    >
      <LongArrowLeft
        width={24}
        height={24}
        color={Colors.OTHERS.KYOTO_HOUSE}
        style={{ marginLeft: 10 }}
      />
      {title && <ThemedText style={{ fontSize: 24, fontFamily: TextStyles.HEADING.LG.fontFamily}} type="heading-sm-bold">{title}</ThemedText>}
    </TouchableOpacity>
  );
};

const generateNavTitle = (pathName: string) =>{

  const path = Array.isArray(pathName) ? pathName : [pathName]
  let title = ''
  switch(path.join('/').toLowerCase()){
    case '/signup':
      title = "Sign up"
      break;
    case '/signin':
      title = "Sign In"
      break;
    case '/confirmemail':
      title = "Confirm Email"
      break;
  }
  return title
}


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
