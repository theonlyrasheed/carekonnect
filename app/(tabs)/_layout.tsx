import NavIconContainer from "@/components/molecules/NavIconContainer";
import TabBar from "@/components/navigation/TabBar";
import { Colors } from "@/constants/Colors";
import { useLocation } from "@/hooks/useLocation";
import { tabs } from "@/store/navigation/tabs";
import { Tabs } from "expo-router";
import { Dimensions } from "react-native";
import { StyleSheet, Text } from "react-native";

export default function TabLayout() {
  useLocation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        headerStyle: styles.headerStyle,
      }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="appointments"
        options={{
          title: "Appointments",
        }}
      />
      <Tabs.Screen
        name="prescriptions"
        options={{
          title: "Prescriptions",
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: "More",
        }}
      />
    </Tabs>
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
    // backgroundColor: Colors.light.background,
    backgroundColor: "red",
    // borderBottomWidth: 0,
  },
});
