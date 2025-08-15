import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";
import ApplicationRoutes from "@/config/routes";
import { Colors } from "@/constants/Colors";
import { router, Stack } from "expo-router";
import { StyleSheet } from "react-native";
import getNotificationHeaderRight from "@/components/navigation/getNotificationHeaderRight";

export const getHeaderOptions = (
  title: string,
  showBackButton: boolean = true
) => ({
  title,
  headerShown: true,
  headerTitleAlign: "center" as const,
  headerStyle: styles.headerStyle,
  headerTitleStyle: styles.headerTitleStyle,
  ...(showBackButton && {
    headerLeft: () => <TopLeftNavIcons />,
    headerRight: getNotificationHeaderRight(),
  }),
});

export default function AppointmentsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
  headerLeft: () => <TopLeftNavIcons />,
  headerRight: getNotificationHeaderRight(),
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: "Appointments",
          headerTitleAlign: "left",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          headerShown: true,
          title: "Appointment Details",
          headerTitleAlign: "center",
        }}
      />

      <Stack.Screen
        name="review-success"
        options={
          {
            // headerShown: false,
          }
        }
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
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="notes"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="prescriptions"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="lab-tests"
        options={{
          headerShown: false,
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
