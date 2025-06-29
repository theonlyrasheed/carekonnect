import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

const MoreLayout = () => {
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
          title: "More",
          headerTitleAlign: "center",
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="contact-support"
        options={{
          title: "Contact Support",
          headerTitleAlign: "center",
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
          headerShown: true,
        }}
      />
    </Stack>
  );
};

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

export default MoreLayout;
