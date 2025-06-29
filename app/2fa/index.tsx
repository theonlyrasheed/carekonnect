import { View, Text, StyleSheet } from "react-native";
import React from "react";
import VerificationIcon from "@/assets/icons/Verification";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";

const TwoFactorAuthScreen = () => {
  return (
    <CustomSafeArea>
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <VerificationIcon style={styles.icon} />
        </View>
        <Text style={styles.text}>
          Set up a PIN for added security. Use the PIN to access your account
        </Text>
        <Button
          text="Use Authenticator App"
          variant="primary"
          onPress={() =>
            router.push(ApplicationRoutes.TWO_FACTOR.GOOGLE as Href<string>)
          }
        />
        <View style={{ marginBottom: 20 }} />
        <Button
          text="Set Up Email 2FA"
          variant="primary"
          onPress={() =>
            router.push(ApplicationRoutes.TWO_FACTOR.VERIFY as Href<string>)
          }
        />
      </View>
    </CustomSafeArea>
  );
};

export default TwoFactorAuthScreen;

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  icon: {
    marginBottom: 10,
  },
  text: {
    marginBottom: 40,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
});
