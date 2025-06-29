// Complete Expo React Native 2FA + Biometric Flow

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Alert,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { Image } from "expo-image";
import { setup2FA, verify2FA } from "@/services/user.service";
import Button from "@/molecules/Input/Button";
import Input from "@/components/global/Inputs/TextInput";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/build/MaterialCommunityIcons";

export default function TwoFAAuthScreen() {
  const [qrCode, setQrCode] = useState(null);
  const [code, setCode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  useEffect(() => {
    checkBiometricSetting();
    getQRCode();
  }, []);

  const getQRCode = async () => {
    try {
      const { data } = await setup2FA();
      console.log(data?.data);
      setQrCode(data?.data?.qrCode);
    } catch (e) {
      console.log({ e }, "error");
    }
  };
  const checkBiometricSetting = async () => {
    const enabled = await AsyncStorage.getItem("biometricEnabled");
    if (enabled === "true") {
      authenticateBiometrically();
    }
  };

  const authenticateBiometrically = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || !enrolled) return;

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login with biometrics",
    });

    if (result.success) {
      Alert.alert("Authenticated via biometrics");
      router.replace(ApplicationRoutes.TABS.HOME);
    }
  };

  const verifyCode = async () => {
    if (!code) return;

    setLoading(true);
    try {
      // Simulate API verification
      const { data } = await verify2FA(code, true);

      console.log(data);
      if (data?.data.verified) {
        Alert.alert("2FA Success");

        // Offer to enable biometrics
        const canBiometric = await LocalAuthentication.hasHardwareAsync();
        const enrolled = await LocalAuthentication.isEnrolledAsync();

        if (canBiometric && enrolled) {
          Alert.alert(
            "Enable biometric login?",
            "",
            [
              {
                text: "No",
                onPress: () => {
                  router.replace(ApplicationRoutes.TABS.HOME);
                },
              },
              {
                text: "Yes",
                onPress: async () => {
                  await AsyncStorage.setItem("biometricEnabled", "true");
                  router.replace(ApplicationRoutes.TABS.HOME);
                },
              },
            ],
            { cancelable: false },
          );
        } else {
          router.replace(ApplicationRoutes.TABS.HOME);
        }
      } else {
        Alert.alert("Invalid code");
      }
    } catch (e) {
      Alert.alert("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  if (!qrCode) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size={"large"} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {qrCode && (
        <>
          <Image source={{ uri: qrCode }} style={{ width: 200, height: 200 }} />
          <MaterialCommunityIcons
            name="reload"
            size={44}
            color="black"
            style={{ marginTop: 10 }}
            onPress={getQRCode}
          />
        </>
      )}

      <Text style={styles.subtitle}>
        Scan this QR with Google Authenticator {code}
      </Text>
      <Text style={styles.title}>Enter 2FA Code Below</Text>
      <Input
        // value={code || ""}
        onChangeText={(txt) => {
          console.log(txt);
        }}
        keyboardType="numeric"
        maxLength={6}
        placeholder="Enter 6-digit code"
      />

      <Button
        textStyle={{ color: Colors.OTHERS.mainBackground }}
        style={{ marginVertical: 20 }}
        onPress={verifyCode}
      >
        Verify
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
    // backgroundColor: "#fff",
  },
  subtitle: {
    fontSize: 15,
    fontWeight: "semibold",
    marginVertical: 30,
    textAlign: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 30,
    textAlign: "center",
  },
  input: {
    borderBottomWidth: 1,
    padding: 12,
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
  },
});
