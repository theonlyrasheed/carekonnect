import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function AppointmentPaymentLayout() {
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
          headerShown: false,
          title: "Appointment Details",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: TopLeftNavIcons,
          // headerRight: () => <TopRightNavIcons />,
        }}
      />
      <Stack.Screen
        name="payment/doctor"
        options={{
          headerShown: true,
          title: "Payment Methods",
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
          // headerRight: () => <TopRightNavIcons />,
        }}
      />
      <Stack.Screen
        name="video-consultation"
        options={{
          // headerShown: true,
          title: "Video Consultation",
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
          // headerRight: () => <TopRightNavIcons />,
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
