import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function AccountSecurityLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: styles.headerTitleStyle,
        headerStyle: styles.headerStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
    >
      <Stack.Screen
        name="change-password"
        options={{
          title: "Change Password",
        }}
      />
      <Stack.Screen
        name="manage-settings"
        options={{
          title: "Manage Settings",
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  container: {},
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  headerStyle: {
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
});
