import React from "react";
import { View, StyleSheet, Text } from "react-native";
import CustomModal from "@/components/global/CustomModal";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import Ionicons from "@expo/vector-icons/Ionicons";
import Button from "@/components/global/Button";

type Props = {
  visible: boolean;
  onClose: () => void;
  message?: string;
};

export default function RescheduleNotAllowedModal({
  visible,
  onClose,
  message = "Unfortunately, you are unable to reschedule your appointment as it is now less than 24 hours away.",
}: Props) {
  return (
    <CustomModal
      isVisible={visible}
      onClose={onClose}
      extraStyles={{ paddingTop: 24, paddingBottom: 24, height: "38%" }}
    >
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Ionicons
            name="alert-circle-outline"
            size={28}
            color={Colors.OTHERS.HEARTWARMING}
          />
        </View>
        <Text style={styles.message}>{message}</Text>
        <Button text="Go Back" extraStyles={styles.button} onPress={onClose} />
      </View>
    </CustomModal>
  );
}

const styles = StyleSheet.create({
  content: {
    width: "100%",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 16,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor: Colors.OTHERS.FORGOTTEN_PINK,
    backgroundColor: "pink",

  },
  message: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    textAlign: "center",
  },
  button: {
    marginTop: 8,
    width: "100%",
    borderRadius: 40,
    height: 56,
  },
});
