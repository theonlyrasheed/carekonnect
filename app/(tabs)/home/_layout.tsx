import { StyleSheet } from "react-native";
import React from "react";
import { router, Stack } from "expo-router";
import AvatarAndName from "@/components/molecules/Tabs/Home/AvatarAndName";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import { Colors } from "@/constants/Colors";
import ApplicationRoutes from "@/config/routes";

const HomeLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: styles.headerStyle,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "",
          headerTitleAlign: "center",
          headerLeft: AvatarAndName,
          headerRight: (props) => <TopBarButtons isNotification onPress={() => {
            router.push(ApplicationRoutes.NOTIFICATIONS.INDEX);
          }}/>,
          headerShown: true,
        }}
      />

      <Stack.Screen
        name="pharmacies"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="patients"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default HomeLayout;

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
});
