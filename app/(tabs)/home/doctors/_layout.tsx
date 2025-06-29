import { StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import {
  CartAndHamburgerTopRightIcons,
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const DoctorsLayout = () => {
  return (
    <Stack
      initialRouteName="overview"
      screenOptions={{
        headerTitleAlign: "left",
      }}
    >
      <Stack.Screen
        name="overview"
        options={{
          title: "Doctors",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndHamburgerTopRightIcons />,
        }}
      />

      <Stack.Screen
        name="specializations"
        options={{
          // headerShown: false,
          title: "Doctors",
          // headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndHamburgerTopRightIcons />,
        }}
      />

      <Stack.Screen
        name="all"
        options={{
          title: "Doctors",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndHamburgerTopRightIcons />,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Doctor's Profile",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndHamburgerTopRightIcons />,
        }}
      />
      <Stack.Screen
        name="preappointment/[id]"
        options={{
          headerShown: true,
          title: "Appointment Details",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />
    </Stack>
  );
};

export default DoctorsLayout;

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
