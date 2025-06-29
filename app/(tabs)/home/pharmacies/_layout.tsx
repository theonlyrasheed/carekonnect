import { StyleSheet } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";

export default function PharmaciesLayout() {
  const { title, id } = useLocalSearchParams<{ title: string; id: string }>();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Pharmacy",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="all"
        options={{
          title: "Pharmacies",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: title || "Pharmacy Details",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
          headerShown: true,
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
