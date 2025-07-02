import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { Link, router } from "expo-router";

import HeadingAndDescription from "@/components/molecules/auth/HeadingAndDescription";
import DynamicField from "@/components/global/Inputs";
import OtherSignInOptions from "@/components/molecules/auth/OtherSignInOptions";
import Button from "@/components/global/Button";
import { ThemedView } from "@/components/ThemedView";

import AuthQuestions from "@/store/auth";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import ApplicationRoutes from "@/config/routes";
import signInValidationSchema from "@/schemas/auth/sign-in";
import onboardingService from "@/services/onboarding.service";
import { fetchUserById } from "@/services/user.service";

import { saveAuthToken, saveUser } from "@/store/user";
import { saveLocation } from "@/store/location";
import { useLocation } from "@/hooks/useLocation";
import useToast from "@/hooks/useToast";
import toast from "@/libs/toast";
import { loader } from "@/libs/loader";
import useAuthStore from "@/store/zustand/auth.zustand";
import { withAuthState } from "@/hoc/withAuthState";

const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");
  const { control, handleSubmit } = useForm();
  const updateUser = useAuthStore((state) => state.updateCurrentUser);
  const temp = useAuthStore((state) => state);

  useLocation();
  const {
    data: user,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUserById(userId),
    enabled: !!userId,
  });

  useEffect(() => {
    if (isSuccess && user) saveUser(user);
  }, [isSuccess, user]);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      temp.setTempLoginEmail(data.email);
      loader.http();
      const response = await onboardingService.signIn(data);
      loader.noHttp();

      if (
        !response ||
        (response && !response.message.toLowerCase().includes("successful"))
      ) {
        throw new Error(response?.message || "Sign-in failed");
      }

      console.log("Sign-in response:", response);

      const { id, token } = response.data;
      updateUser(response.data);
      await saveUser(response.data);
      setUserId(id);
      await saveAuthToken(token);
      await refetch();
      // router.dismissAll();
      // router.replace(ApplicationRoutes.TABS.HOME);
    } catch (err) {
      console.log("Sign-in error:", err);
      toast.error("Invalid login credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <HeadingAndDescription
        heading="Welcome back!"
        description="Please enter your login details to continue."
      />

      <ThemedView style={styles.formContainer}>
        <ThemedView style={styles.inputContainer}>
          {AuthQuestions.signIn.map((question, index) => (
            <Controller
              key={index}
              control={control}
              rules={signInValidationSchema?.[question.key]}
              name={question.key}
              defaultValue={
                question.key === "email" ? temp.tempLoginEmail : null
              }
              render={({
                field: { value, onChange, onBlur },
                fieldState: { error },
              }) => (
                <DynamicField
                  name={question.key}
                  type={question.type}
                  placeholder={question.placeholder}
                  keyboardType={question.keyboardType ?? "default"}
                  label={question.label}
                  onChangeText={onChange}
                  value={value}
                  onBlur={onBlur}
                  showIcon={question?.showIcon}
                  error={error?.message}
                  secure={question.secure ?? false}
                />
              )}
            />
          ))}

          <Link
            href={ApplicationRoutes.AUTH.ACCOUNT_RECOVERY.FORGOT_PASSWORD}
            style={styles.forgotPassword as TextStyle}
          >
            Forgot Password?
          </Link>
        </ThemedView>

        <OtherSignInOptions />

        <ThemedView style={styles.footer}>
          <Link
            href={ApplicationRoutes.AUTH.SIGNUP}
            style={styles.signUpLink as TextStyle}
          >
            Don't have an account?{" "}
            <Text style={styles.signUpText as TextStyle}>Sign up here</Text>
          </Link>

          <Button
            text="Continue to sign in"
            backgroundColor={Colors.GREEN.SIX}
            hoverColor={Colors.GREEN.ELEVEN}
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            extraStyles={styles.signInButton as ViewStyle}
          />
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
};

export default withAuthState(SignIn, true, ApplicationRoutes.TABS.HOME);

const styles = StyleSheet.create({
  container: {
    gap: 36,
  },
  formContainer: {
    flex: 1,
    gap: 56,
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 30,
  },
  inputContainer: {
    gap: 40,
    width: "100%",
    alignItems: "flex-end",
  },
  forgotPassword: {
    ...TextStyles.BODY.MD,
    fontWeight: "500",
    alignSelf: "flex-end",
  },
  footer: {
    gap: 30,
    width: "100%",
    alignItems: "center",
  },
  signUpLink: {
    ...TextStyles.BODY.MDMedium,
    textAlign: "center",
  } as TextStyle,
  signUpText: {
    color: Colors.GREEN.ELEVEN,
  },
  signInButton: {
    width: "100%",
  },
});
