import { View, Text } from "react-native";
import React from "react";
import Button from "@/components/global/Button";
import CustomSafeArea from "@/components/CustomSafeArea";
import { router } from "expo-router";
import NotFound from "@/components/global/NotFound";

const NotFoundScreen = () => {
  return (
    <CustomSafeArea>
      <NotFound title="Route does not exist" onPress={() => router.back()} />
    </CustomSafeArea>
  );
};

export default NotFoundScreen;
