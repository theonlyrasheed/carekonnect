import { StyleSheet } from "react-native";
import React, { useState, useEffect } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import NotificationTemplate from "@/components/templates/Notifications/NotificationTemplate";
import { isTablet } from "@/utils/general";
import { INotificationType } from "@/interfaces/notiifcation";
import useNotifications from "@/hooks/useNotifications";

export enum TABS {
  URGENT = "urgent",
  GENERAL = "general",
  INFORMATIONAL = "informational",
}

export const TAB_LABELS = {
  [TABS.URGENT]: "Urgent",
  [TABS.GENERAL]: "General",
  [TABS.INFORMATIONAL]: "Informational",
};

const TAB_TO_NOTIFICATION_TYPE: Record<TABS, INotificationType> = {
  [TABS.URGENT]: "priority",
  [TABS.GENERAL]: "general",
  [TABS.INFORMATIONAL]: "promotion",
};

const NotificationsScreen = () => {
  const [activeTab, setActiveTab] = useState<TABS>(TABS.URGENT);
  const { resetUnreadCount } = useNotifications();
  const [notificationType, setNotificationType] = useState<INotificationType>(
    TAB_TO_NOTIFICATION_TYPE[activeTab]
  );

  // Reset unread notification count when this screen is visited
  useEffect(() => {
    resetUnreadCount();
  }, [resetUnreadCount]);

  const handleTabChange = (tab: string) => {
    const newTab = Object.keys(TAB_LABELS).find(
      (key) => TAB_LABELS[key as TABS] === tab
    ) as TABS;
    setActiveTab(newTab);
    setNotificationType(TAB_TO_NOTIFICATION_TYPE[newTab]);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <NotificationTemplate
        notificationType={notificationType}
        activeTabLabel={TAB_LABELS[activeTab]}
        onTabChange={handleTabChange}
        tabLabels={Object.values(TAB_LABELS)}
        isTablet={isTablet()}
      />
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({});

export default NotificationsScreen;