import { Colors } from "@/constants/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";
import { useStatusBarNotificationMessage } from "@/store/zustand/notification.zustand";
import { ThemedText } from "@/components/atoms/ThemedText";
import React from "react";
import { View } from "react-native";

export default function TopMessage() {
  const $statusBarNotificationMessage = useStatusBarNotificationMessage()
  const inset = useSafeAreaInsets();
  
  if (!$statusBarNotificationMessage) return null;
  return (
    <View
      style={[
        {
          top: 0,
          position: "absolute",
          width: "100%",
          backgroundColor:
            $statusBarNotificationMessage?.backgroundColor ||
            Colors.GREEN.ELEVEN,
          zIndex: 100,
          paddingTop: inset.top+10,
          paddingBottom: 15,
          paddingHorizontal: 25,
          justifyContent: "flex-end",
          alignItems: "center",
        },
        $statusBarNotificationMessage.style,
      ]}
    >
      <ThemedText style={{ width: '90%', color: $statusBarNotificationMessage?.color }} lightColor={"primary"}>
        {$statusBarNotificationMessage?.content}
      </ThemedText>
      <AntDesign
        onPress={() => {
          useStatusBarNotificationMessage.setState(null);
        }}
        name="closecircle"
        size={24}
        color={$statusBarNotificationMessage?.color}
        style={{ position: "absolute", right: 20, bottom: 10 }}
      />
    </View>
  );
}
