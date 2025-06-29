import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function PrescriptionsLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: styles.headerTitleStyle,
        headerStyle: styles.headerStyle,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Prescriptions",
          headerTitleAlign: "center",
          headerShown: true,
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
