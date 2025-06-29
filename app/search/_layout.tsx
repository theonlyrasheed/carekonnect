import { StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";

const SearchLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
      }}
    >
      <Stack.Screen
        name="[query]"
        options={{
          headerShown: true,
          headerLeft: () => <TopLeftNavIcons />,
          title: "Search",
        }}
      />
    </Stack>
  );
};

export default SearchLayout;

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
