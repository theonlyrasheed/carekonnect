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

const TwoFactorAuthOTPScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [codes, setCodes] = useState<string[] | undefined>(Array(6).fill(""));
  const [errorMessages, setErrorMessages] = useState<string[]>();
  const [stage, setStage] = useState<"create" | "confirm">("create");
  const [firstPin, setFirstPin] = useState<string | null>(null);

  const refs: RefObject<TextInput | null>[] = [
    useRef<TextInput | null>(null),
    useRef<TextInput | null>(null),
    useRef<TextInput | null>(null),
    useRef<TextInput | null>(null),
    useRef<TextInput | null>(null),
    useRef<TextInput | null>(null),
  ];

  const onChangeCode = (text: string, index: number) => {
    if (text.length > 1) {
      setErrorMessages(undefined);
      const newCodes = text.split("");
      setCodes(newCodes);
      refs[5]!.current?.focus();
      return;
    }

    setErrorMessages(undefined);
    const newCodes = [...codes!];
    newCodes[index] = text;
    setCodes(newCodes);

    if (text !== "" && index < 5) {
      refs[index + 1]!.current?.focus();
    } else if (text !== "" && index >= 5) {
      handlePinSubmission(newCodes.join("") + text);
    }
  };

  const handlePinSubmission = async (pin: string) => {
    if (stage === "create") {
      setFirstPin(pin);
      setStage("confirm");
      setCodes(Array(6).fill(""));
      refs[0]?.current?.focus();
    } else if (stage === "confirm") {
      try {
        if (pin !== firstPin) {
          setErrorMessages(["PINs do not match. Please try again."]);
          return;
        }
        setIsLoading(true);
        await mockBackendConfirmation(pin);
        setIsLoading(false);
        router.push(ApplicationRoutes.TWO_FACTOR.SUCCESS);
      } catch (error) {
        setIsLoading(false);
        setErrorMessages([(error as Error).message]);
        setCodes(Array(6).fill(""));
        refs[0]?.current?.focus();
      }
    }
  };

  const mockBackendConfirmation = (pin: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 2000);
    });
  };

  return (
    <CustomSafeArea>
      <View style={styles.container}>
        {isLoading ? (
          <FullScreenLoader
            heading="Confirming, please hold on..."
            size="large"
            hideLoadingText
          />
        ) : (
          <>
            <Text style={styles.topText}>
              {stage === "create"
                ? "Create a 6-digit PIN that you can remember"
                : "Confirm your PIN"}
            </Text>
            <OTPInput
              codes={codes!}
              errorMessages={errorMessages}
              onChangeCode={onChangeCode}
              refs={refs as any}
              containerStyle={{
                marginBottom: !errorMessages ? 68 : 10,
              }}
              config={{
                backgroundColor: Colors.OTHERS.FALLING_SNOW,
                textColor: Colors.light.text,
                borderColor: "#DFE4D7",
                errorColor: "red",
                focusColor: "green",
              }}
            />
            <View style={styles.bottomContentContainer}>
              <Text style={styles.receivedCode}>Didn't receive code? </Text>
              <TouchableOpacity>
                <Text style={styles.resendText}>Resend</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </CustomSafeArea>
  );
};

export default TwoFactorAuthOTPScreen;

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
