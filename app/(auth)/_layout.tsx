import React from "react";
import { Slot, Stack } from "expo-router";
import defaultHeaderStyles from "@/constants/DefaultHeaderStyles";
import authScreens from "@/store/screens/auth";
import { ContainerScrollView } from "@/components/ThemedView";
import { TopNavAuthBackAction } from "@/components/navigation/TopNavAuthBackAction";

const AuthLayout = () => {
  return (
    <>
      <ContainerScrollView withSafeArea>
        <TopNavAuthBackAction />
        <Slot />
      </ContainerScrollView>
    </>
  );
};

export default AuthLayout;
