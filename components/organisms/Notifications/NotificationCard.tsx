import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import FirstAidIcon from "@/assets/icons/FirstAid";
import { INotification } from "@/interfaces/notiifcation";
import { Colors } from "@/constants/Colors";
import { DateTime } from "luxon";
import IconContainer from "@/components/atoms/IconContainer";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { isTablet } from "@/utils/general";
import useNotifications from "@/hooks/useNotifications";

interface Props {
  notification: INotification;
  onRead?: () => void;
  autoMarkAsRead?: boolean;
}

const NotificationCard = ({
  notification,
  onRead,
  autoMarkAsRead = false,
}: Props) => {
  const { markAsRead } = useNotifications();
  const time = DateTime.fromISO(notification?.createdAt).toFormat("h:mm a");

  useEffect(() => {
    if (autoMarkAsRead && notification?.id && !notification.isRead) {
      handleMarkAsRead();
    }
  }, [notification?.id, autoMarkAsRead, notification.isRead]);

  const goTo = (route: Href) => {
    router.push(route);
  };

  const handleMarkAsRead = async () => {
    if (notification?.id && !notification.isRead) {
      await markAsRead(notification.id);
      if (onRead) onRead();
    }
  };

  const handleNavigation = () => {
    handleMarkAsRead();

    const action = notification?.data?.action;
    if (!action) return;

    switch (action) {
      case "view_appointment":
        if (notification?.data?.appointmentId) {
          goTo(
            `${ApplicationRoutes.TABS.APPOINTMENTS.INDEX}/${notification.data.appointmentId}`
          );
        }
        break;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        notification.isRead ? styles.readContainer : styles.unreadContainer,
      ]}
      onPress={handleNavigation}
      activeOpacity={0.7}
    >
      <IconContainer SvgIcon={<FirstAidIcon />} style={styles.iconContainer} />
      <View style={styles.content}>
        <View style={styles.titleTime}>
          <Text
            style={[
              styles.title,
              notification.isRead ? styles.readTitle : styles.unreadTitle,
            ]}
          >
            {notification.title}
          </Text>
          <Text style={styles.time}>{time}</Text>
        </View>
        <Text style={styles.description}>{notification.body}</Text>
        {notification?.data?.action && (
          <View>
            <Text style={styles.button}>Tap to view</Text>
          </View>
        )}
      </View>
      {!notification.isRead && <View style={styles.unreadIndicator} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 20,
    borderWidth: 1,
    borderRadius: 12,
    gap: 10,
    backgroundColor: "white",
    position: "relative",
  },
  unreadContainer: {
    borderColor: Colors.OTHERS.SILENT_STORM,
    borderLeftWidth: 3,
    borderLeftColor: Colors.GREEN.ELEVEN,
  },
  readContainer: {
    borderColor: Colors.OTHERS.SILENT_STORM,
  },
  iconContainer: {
    flexBasis: "20%",
  },
  content: {
    flexBasis: "80%",
  },
  titleTime: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 10,
    marginBottom: 5,
  },
  title: {
    fontSize: 14,
    marginBottom: 5,
    flexBasis: isTablet() ? undefined : "80%",
  },
  unreadTitle: {
    fontWeight: "600",
  },
  readTitle: {
    fontWeight: "400",
  },
  description: {
    fontSize: 12,
    fontWeight: 500,
    color: Colors.OTHERS.SUGAR_PINE,
    marginBottom: 5,
  },
  time: {
    fontSize: 12,
    fontWeight: 400,
    color: Colors.OTHERS.SUGAR_PINE,
    flexBasis: isTablet() ? undefined : "20%",
  },
  button: {
    fontSize: 12,
    fontWeight: 500,
    color: Colors.GREEN.ELEVEN,
    textDecorationLine: "underline",
  },
  unreadIndicator: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.GREEN.ELEVEN,
  },
});

export default NotificationCard;
