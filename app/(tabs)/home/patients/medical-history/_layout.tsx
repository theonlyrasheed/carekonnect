import { StyleSheet } from "react-native";
import React from "react";
import { router, Stack } from "expo-router";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import { APP_ROUTES } from "@/config/routes";

const MedicalHistoryLayout = () => {
  return (
    <Stack
      screenOptions={{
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
        name="index"
        options={{
          headerShown: true,
          title: "Medical History",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
    </Stack>
  );
};

export default MedicalHistoryLayout;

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
