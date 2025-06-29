import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  TextInput,
  Pressable,
} from "react-native";
import { RefObject, useRef, useState } from "react";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import HeadingAndDescription from "@/components/molecules/auth/HeadingAndDescription";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import OTPInput from "@/components/global/Inputs/OTPInput";
import { Link, RelativePathString, router } from "expo-router";
import { Colors } from "@/constants/Colors";
import ApplicationRoutes from "@/config/routes";
import TextStyles from "@/constants/TextStyles";
import onboardingService from "@/services/onboarding.service";
import { useOnboardingStore } from "@/store/zustand/onboarding.zustand";
import { IAccountVerificationPayload } from "@/interfaces/user-account";
import toast from "@/libs/toast";
import OTPCodeInput from "@/components/global/Inputs/OTPCodeInput";
import { loader } from "@/libs/loader";

const ConfirmEmail = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [codes, setCodes] = useState<string | undefined>("");
  const [errorMessages, setErrorMessages] = useState<string[]>();
  const currentUserEmail = useOnboardingStore(
    (state) => state.currentUserEmail,
  );

  React.useEffect(() => {
    loader.all();
  }, []);
  const onChangeCode = (text: string, index: number) => {
    setCodes(text);
    if (text && text.length == 4) {
      confirmVerificationCode(text);
    }
  };

  async function confirmVerificationCode(lastCode: string) {
    try {
      const fullCode = [...codes!, lastCode].join("");
      setIsLoading(true);

      const payload: IAccountVerificationPayload = {
        emailOrPhone: (currentUserEmail as string).toLowerCase(),
        type: "email",
        code: lastCode.trim(),
      };

      const res = await onboardingService.confirmEmailVerificationCode(payload);

      if (res && res == "success") {
        router.dismissTo(ApplicationRoutes.AUTH.SUCCESS as RelativePathString);
      } else {
        setIsLoading(false);
      }
      setCodes("");
    } catch (e) {
    } finally {
      setIsLoading(false);
    }
  }

  async function resendVerificationCode() {
    loader.http()
    const res = await onboardingService.resendVerificationCode({
      email: currentUserEmail as string,
    });
    loader.noHttp()
    if (res && res == "success") {
      toast.success("Verification code sent!, check your email");
    }
  }

  if (isLoading) {
    return <FullScreenLoader heading="Confirming, please hold on..." />;
  }

  return (
    <KeyboardAvoidingView>
      <TouchableWithoutFeedback>
        <View style={styles.container}>
          <HeadingAndDescription
            heading="Got it, please confirm your email address!"
            description="You will get a confirmation code via your email, please enter the code below in order to continue."
          />
          <OTPCodeInput
            codes={codes!}
            errorMessages={errorMessages}
            onChangeCode={onChangeCode}
            boxStyle={{
              backgroundColor: "#EFF2E7",
              borderColor: "#DFE4D7",
            }}
          />

          <View
            style={{
              flexDirection: "row",
              width: "100%",
              justifyContent: "center",
            }}
          >
            <Text style={{ ...TextStyles.BODY.MD, fontWeight: "500" }}>
              Didn't receive code?
            </Text>
            <Pressable onPress={resendVerificationCode}>
              <Text
                style={{
                  ...TextStyles.BODY.MD,
                  fontWeight: "500",
                  color: Colors.GREEN.SEVEN,
                  marginLeft: 3,
                }}
              >
                Resend
              </Text>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default ConfirmEmail;

const styles = StyleSheet.create({
  container: {
    gap: 36,
  },
});
