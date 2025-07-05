import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";
import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";
import AvatarAndName from "@/components/molecules/Tabs/Home/AvatarAndName";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import ApplicationRoutes from "@/config/routes";

const CreateAppointmentLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Schedule Appointment",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          // headerLeft: () => <TopLeftNavIcons />,
          // headerRight: (props) => (
          //   <TopBarButtons
          //     isNotification
          //     onPress={() => {
          //       router.push(ApplicationRoutes.NOTIFICATIONS.INDEX);
          //     }}
          //   />
          // ),
        }}
      />
      {/* app/(tabs)/appointments/time-availabilities */}
      <Stack.Screen
        name="calendar"
        options={{
          title: "Schedule Appointment",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
        }}
      />
    </Stack>
  );
};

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

export default CreateAppointmentLayout;
