import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function AppointmentsLayout() {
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
          headerShown: true,
          title: "Appointments",
          headerTitleAlign: "left",
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
        }}
      />
      {/* <Stack.Screen
            name="[id]"
            options={{
                headerShown: true,
                title: "Appointment Details",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: TopLeftNavIcons,
                headerRight: () => <TopRightNavIcons />,
            }}
            /> */}

      <Stack.Screen
        name="review-success"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="call"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="create/index"
        options={{
          title: "Schedule Appointment",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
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
