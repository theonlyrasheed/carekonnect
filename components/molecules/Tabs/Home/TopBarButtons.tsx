import { StyleSheet, View, TouchableOpacity } from "react-native";
import React from "react";
import NotificationIcon from "@/assets/icons/Notification";
import MenuDotIcon from "@/assets/icons/MenuDot";
import NavIconContainer from "../../NavIconContainer";
import { usePathname, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CartButtonAndModal from "@/components/navigation/CartButtonAndModal";
import useNotifications from "@/hooks/useNotifications";
import CalendarIcon from "@/assets/icons/Calendar";

interface Props {
  onPress?: () => void;
  icon?: React.ReactNode;
  isNotification?: boolean;
}
const TopBarButtons = ({ isNotification = false, ...props }: Props) => {
  const pathname = usePathname();
  const { unreadCount } = useNotifications();

  const handleNotificationPress = () => {
    if (props.onPress) {
      props.onPress();
    }
  };

  console.log("unreadCount", unreadCount);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={handleNotificationPress}
      >
        <NavIconContainer
          SvgIcon={props.icon || <NotificationIcon />}
          isActive={pathname === ApplicationRoutes.NOTIFICATIONS.INDEX}
          count={unreadCount > 0 && isNotification ? unreadCount : undefined}
          style={{
            minHeight: 0,
            marginTop: 25,
          }}
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push(ApplicationRoutes.TABS.APPOINTMENTS.CREATE)}
      >
        <CalendarIcon />
      </TouchableOpacity>

      <View style={{ width: 14 }} />
    </View>
  );
};

export default TopBarButtons;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    transform: "translateX(20px)",
  },
  iconButton: {
    height: 48,
    width: 48,
    justifyContent: "center",
    alignItems: "center",
  },
});
