import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChangePasswordSchema } from "@/schemas/settings/change-password";
import { z } from "zod";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";
import useToast from "@/hooks/useToast";
import { useMutation } from "@tanstack/react-query";
import { changePasswordApi } from "@/services/user.service";
import { extractServerErrorMessage } from "@/utils/general";

const ChangePasswordForm = () => {
  const { showToast } = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const mutation = useMutation({
    mutationFn: changePasswordApi,
    onSuccess: (data) => {
      showToast("success", "Password changed successfully!");
      reset();
    },
    onError: (error: any) => {
      let errorMessage = extractServerErrorMessage(error);
      if (
        error?.data &&
        typeof error?.data === "string" &&
        error?.data?.toLowerCase().includes("invalid user credentials")
      ) {
        errorMessage = "Incorrect current password";
      }
      showToast(
        "error",
        errorMessage || "An error occured while changing password"
      );
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof ChangePasswordSchema>> = async (
    payload
  ) => {
    const updatedPayload = {
      oldPassword: payload.currentPassword,
      newPassword: payload.newPassword,
    };
    try {
      mutation.mutateAsync(updatedPayload);
    } catch (error) {
      console.error("Error changing password", error);
      throw error;
    }
  };

  return (
    <View>
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Enter Current Password"
            name="currentPassword"
            type="password"
            secure
            showIcon="password"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors.currentPassword && errors.currentPassword.message}
          />
        )}
        name="currentPassword"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Enter New Password"
            name="newPassword"
            type="password"
            showIcon="password"
            secure
            placeholder=""
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors.newPassword && errors.newPassword.message}
          />
        )}
        name="newPassword"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            showIcon="password"
            placeholder=""
            secure
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 60 }}
            error={errors.confirmPassword && errors.confirmPassword.message}
          />
        )}
        name="confirmPassword"
      />

      <Button
        text="Change Password"
        onPress={handleSubmit(onSubmit)}
        extraStyles={styles.button}
        loading={mutation.isPending}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    marginBottom: 60,
  },
});

export default ChangePasswordForm;
