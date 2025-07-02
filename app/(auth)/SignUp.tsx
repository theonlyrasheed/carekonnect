import { StyleSheet, Text, View, ScrollView, Pressable } from "react-native";
import React, { useCallback, useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import TextStyles from "@/constants/TextStyles";
import AuthQuestions from "@/store/auth";
import DynamicField from "@/components/global/Inputs";
import {
  Href,
  Link,
  RelativePathString,
  router,
  useFocusEffect,
} from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { Colors } from "@/constants/Colors";
import OtherSignInOptions from "@/components/molecules/auth/OtherSignInOptions";
import Button from "@/components/global/Button";
import HeadingAndDescription from "@/components/molecules/auth/HeadingAndDescription";
import { useForm, Controller } from "react-hook-form";
import signUpValidationSchema from "@/schemas/auth/sign-up";
import TermsModal from "@/components/organisms/auth/TermsModal";
import onboardingService from "@/services/onboarding.service";
import { useOnboardingStore } from "@/store/zustand/onboarding.zustand";
import { ContainerScrollView } from "@/components/ThemedView";
import Checkbox from "@/components/global/Inputs/Checkbox";
import { validationToFormError } from "@/utils/errorHandler";
import { firstName } from "@/constants/defaultValueDataMap";

const SignUp = () => {
  const questions = AuthQuestions.signUp;
  const [showTermsAndConditions, setShowTermsAndConditions] =
    useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isAgreedToTerms, setIsAgreedToTerms] = useState<boolean>(false);
  const updateCurrentUserEmail = useOnboardingStore(
    (state) => state.updateCurrentUserEmail
  );
  // hate to use state for error, but seems no choice right now, my brain is ...
  const [apiFormError, setApiFormError] = useState<Record<any, any>>({});

  useFocusEffect(
    useCallback(() => {
      // This effect runs when the screen comes into focus
      setShowTermsAndConditions(false);
      return () => {
        // This runs when the screen goes out of focus
        setShowTermsAndConditions(false);
      };
    }, [])
  );

  const { control, handleSubmit, formState, } = useForm({
    mode: "onChange",
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setApiFormError({});
      data.userType = "doctor";
      const payload = {
        ...data,
        firstName: data?.firstName.trim(),
        lastName: data?.lastName.trim(),
        userType: "doctor",
        email: data?.email.trim(),
        password: data?.password.trim(),
      };
      const res = await onboardingService.signUp(payload);
      if (res && res == "success") {
        updateCurrentUserEmail(data.email); // in order to access the email in verification screen
        setLoading(false);
        router.push(ApplicationRoutes.AUTH.CONFIRM_EMAIL as RelativePathString);
      }
    } catch (error) {
      setApiFormError(validationToFormError((error as any).data));
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = (accept: any) => {
    // control.(true);
    
    setIsAgreedToTerms(accept);
  };

  return (
    <View style={styles.container}>
      <HeadingAndDescription
        heading="Let's start from knowing you!"
        description="Sign up with your name, email, and password to get started with personalised expert support."
      />
      <View style={{ gap: 44, alignItems: "center", width: "100%" }}>
        <View style={{ gap: 16, width: "100%", alignItems: "flex-end" }}>
          <View style={{ gap: 24, width: "100%" }}>
            {questions?.map(({key, ...question}, i) => (
              <Controller
                key={i}
                control={control}
                rules={
                  signUpValidationSchema?.[
                    key as keyof typeof signUpValidationSchema
                  ]
                }
                name={key as keyof typeof signUpValidationSchema}
                render={({
                  field: { value, onChange, onBlur },
                  fieldState: { error },
                }) => (
                  <DynamicField
                    {...question}
                    onChange={onChange}
                    name={key as keyof typeof signUpValidationSchema}
                    type={question.type}
                    placeholder={question.placeholder}
                    keyboardType={question.keyboardType ?? "default"}
                    label={question.label}
                    onChangeText={(v) => {
                      onChange(v);
                      setApiFormError({});
                    }}
                    value={value}
                    onBlur={(v: any) => {
                      onBlur();
                      setApiFormError({});
                    }}
                    showIcon={question?.showIcon}
                    error={error?.message || apiFormError?.[key]}
                    secure={question.secure ?? false}
                  />
                )}
              />
            ))}
          </View>

          <View style={{ flexDirection: "row", paddingTop: 10 }}>
            <Link
              href={ApplicationRoutes.AUTH.SIGNIN as RelativePathString}
              style={{ ...TextStyles.BODY.MDMedium, fontWeight: "500" }}
            >
              Already have an account?
            </Link>
            <Link
              href={ApplicationRoutes.AUTH.SIGNIN as RelativePathString}
              style={{
                ...TextStyles.BODY.MDMedium,
                fontWeight: "500",
                color: Colors.GREEN.SEVEN,
                marginLeft: 3,
              }}
            >
              Sign in here
            </Link>
          </View>
        </View>

        <OtherSignInOptions />

        <View style={{ gap: 33, marginBottom: 23, alignItems: "center" }}>
          <View style={{ flexDirection: "row" }}>
            <Checkbox
              isChecked={isAgreedToTerms}
              action={(action) => handleAccept(!!action)}
            />
            <Text
              style={{
                ...TextStyles.BODY.LG,
                textAlign: "left",
                color: Colors.OTHERS.black,
                width: "90%",
              }}
              onPress={() => setShowTermsAndConditions(true)}
            >
              By continuing you are indicating that you agree to the of the
              people{" "}
              <Text style={{ color: Colors.GREEN.ELEVEN }}>
                Terms of service
              </Text>{" "}
              and{" "}
              <Text style={{ color: Colors.GREEN.ELEVEN }}>Privacy Policy</Text>
              .
            </Text>
          </View>

          <Button
            text="Continue to Sign up"
            backgroundColor="#446832"
            hoverColor={Colors.GREEN.SIX}
            disabled={
              !isAgreedToTerms || formState.isSubmitting || !formState.isValid
            }
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            extraStyles={{ minWidth: "100%" }}
          />
        </View>
      </View>

      <TermsModal
        isModal
        showTermsAndConditions={showTermsAndConditions}
        setShowTermsAndConditions={setShowTermsAndConditions}
        isAgreedToTerms={isAgreedToTerms}
        setIsAgreedToTerms={handleAccept}
      />
    </View>
  );
};

export default SignUp;
const styles = StyleSheet.create({
  container: {
    gap: 36,
  },
});
