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
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: "Add Note",
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Note",
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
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
