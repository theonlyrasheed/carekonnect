import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import ApplicationRoutes from "@/config/routes";
import { Colors } from "@/constants/Colors";
import { router, Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function AppointmentsLayout() {
  return (
    <Stack
      screenOptions={{
        // headerShown: true,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: (props) => (
          <TopBarButtons
            isNotification
            onPress={() => {
              router.push(ApplicationRoutes.NOTIFICATIONS.INDEX);
            }}
          />
        ),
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
        name="time-availabilities"
        options={{
          // headerShown: false,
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
