import { StyleSheet } from "react-native";
import React from "react";
import { router, Stack } from "expo-router";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import { APP_ROUTES } from "@/config/routes";

const PatientsLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "left",
        headerRight: () => (
          <TopBarButtons
            isNotification
            onPress={() => {
              router.push(APP_ROUTES.NOTIFICATIONS.INDEX);
            }}
          />
        ),
      }}
    >
      <Stack.Screen
        name="all"
        options={{
          title: "Patients",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Patient's Profile",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
      <Stack.Screen
        name="medical-history/index"
        options={{
          headerShown: false,
          title: "Medical History",
        }}
      />
    </Stack>
  );
};

export default PatientsLayout;

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
});
