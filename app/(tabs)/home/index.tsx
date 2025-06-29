import CustomSafeArea from "@/components/CustomSafeArea";
import { View, StyleSheet, ScrollView, RefreshControl } from "react-native";
import HomeTemplate from "@/components/templates/Tabs/Home";
import useAuthStore from "@/store/zustand/auth.zustand";
import { useEffect, useRef, useState } from "react";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { useQueryClient } from "@tanstack/react-query";
import { set } from "zod";
import { Animated } from "react-native";
import { withAuthState } from "@/hoc/withAuthState";

function Home() {
  
  // useEffect(() => {
  //   router.push(ApplicationRoutes.HOSPITALS.APPOINTMENT_DETAILS)
  // }, [])

  const [isRefreshing, setIsRefreshing] = useState(false);
  const queryClient = useQueryClient();

  const onRefresh = () => {
    setIsRefreshing(true);
    try {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["top-specialists"] });
    } catch (error) {
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.container}>
        <HomeTemplate />
        <View
          style={{
            marginBottom: 100,
          }}
        />
      </View>
    </ScrollView>
  );
}
export default withAuthState(Home, false, ApplicationRoutes.ONBOARDING.MAIN)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
