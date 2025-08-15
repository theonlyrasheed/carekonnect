import React from "react";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import ApplicationRoutes from "@/config/routes";
import { router } from "expo-router";

export const getNotificationHeaderRight = () => () => (
  <TopBarButtons
    isNotification
    onPress={() => {
      router.push(ApplicationRoutes.NOTIFICATIONS.INDEX);
    }}
  />
);

export default getNotificationHeaderRight;
