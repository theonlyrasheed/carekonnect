import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function HistoryLayout() {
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
        name="lab/index"
        options={{
          title: "Lab History",
        }}
      />
      <Stack.Screen
        name="lab/[id]"
        options={{
          title: "Lab Details",
        }}
      />
      <Stack.Screen
        name="prescription/index"
        options={{
          title: "Prescription History",
        }}
      />
      <Stack.Screen
        name="prescription/[id]"
        options={{
          title: "Prescription Details",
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
