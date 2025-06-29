import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { RefObject, useRef, useState } from "react";
import OTPInput from "@/components/global/Inputs/OTPInput";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import CustomSafeArea from "@/components/CustomSafeArea";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import GoogleTwoFactorAuthOTPScreen from "@/app/2fa/google";

const FactorAuthOTPScreen = () => {
  return <GoogleTwoFactorAuthOTPScreen />;
};

export default GoogleTwoFactorAuthOTPScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.background,
    padding: 24,
    flex: 1,
  },
  topText: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 68,
  },
  bottomContentContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
  },
  receivedCode: {
    ...TextStyles.BODY.MD,
    fontWeight: "500",
  },
  resendText: {
    ...TextStyles.BODY.MD,
    fontWeight: "500",
    color: Colors.GREEN.SEVEN,
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: "rgba(0, 0, 0, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  loadingText: {
    marginTop: 20,
    position: "absolute",
    top: 14,
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
  },
});
