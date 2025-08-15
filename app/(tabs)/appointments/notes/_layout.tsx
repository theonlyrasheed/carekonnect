import getNotificationHeaderRight from "@/components/navigation/getNotificationHeaderRight";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function AppointmentNoteLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Notes",
          headerShown: true,
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: getNotificationHeaderRight(),
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: "Add Note",
          headerShown: true,
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: getNotificationHeaderRight(),
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Note",
          headerShown: true,
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: getNotificationHeaderRight(),
        }}
      />
    </Stack>
  );
}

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
