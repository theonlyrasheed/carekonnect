import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProfileUpdateSchema } from "@/schemas/settings/profile";
import { z } from "zod";
import useToast from "@/hooks/useToast";
import { useUser } from "@/hooks/useUser";
import { updateUserProfile } from "@/services/user.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveUser } from "@/store/user";
import { IUser } from "@/interfaces/user-account";
import {
  extractServerErrorMessage,
  transformPhoneNumber,
} from "@/utils/general";
import useAuthStore from "@/store/zustand/auth.zustand";
import AutoSelectInputField from "@/molecules/Input/AutoSelectInputField";
import { generateError } from "@/validators/setErrors";
import { genderQuestions } from "@/store/gender";
import { trackError } from "@/services/mixpanel";

interface Props {
  uploadProfileImage?: () => Promise<string>;
  pickedImage: string | null;
  uploadErrorMsg: string | null;
}

const ProfileSettingsForm = (props: Props) => {
  const { showSuccessToast, showErrorToast } = useToast();
  const [loading, setLoading] = useState(false);
  const { user, refreshUserData: refetch } = useUser();
  const queryClient = useQueryClient();
  const updateUser = useAuthStore((state) => state.updateCurrentUser);

  const mutation = useMutation({
    mutationFn: updateUserProfile,
    onMutate: () => {
      setLoading(true);
    },
    onSuccess: async (data) => {
      const userData = { ...user, ...(data as any)?.user };
      updateUser(userData);
      await saveUser(userData);
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      await refetch();
      showSuccessToast("Success!", "Your profile has been updated.");
    },
    onError: (error) => {
      showErrorToast(
        extractServerErrorMessage(error) ||
          "Error updating profile. Please try again.",
      );
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    setError
  } = useForm({
    resolver: zodResolver(ProfileUpdateSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phoneNumber: user?.phoneNumber || "",
      address: user?.address || "",
      gender: user?.gender || "",
      dob: user?.dob || "",
    },
  });

  useEffect(() => {
    setValue("firstName", user?.firstName || "");
    setValue("lastName", user?.lastName || "");
    setValue("email", user?.email || "");
    setValue("phoneNumber", user?.phoneNumber || "");
    setValue("address", user?.address || "");
    setValue("gender", user?.gender || "");
    setValue("dob", user?.dob || "");
  }, [user]);

  const onSubmit: SubmitHandler<z.infer<typeof ProfileUpdateSchema>> = async (
    payload,
  ) => {
    let url;
    try {
      setLoading(true);
      if (props.uploadProfileImage && props.pickedImage) {
        url = await props.uploadProfileImage();
      }
      const transformedPhone = transformPhoneNumber(payload.phoneNumber);

      const dataPayload = {
        phoneNumber: transformedPhone,
        avatarUrl: url || user?.profile?.avatarUrl,
        address: payload.address || user?.address,
        lastName: payload.lastName || user?.lastName,
        firstName: payload.firstName || user?.firstName,
        dob: payload.dob || user?.dob,
        gender: payload.gender || user?.gender,
      };

      if (!url && props.uploadErrorMsg) {
        showErrorToast("Error", props.uploadErrorMsg);
        return;
      }

      await mutation.mutateAsync(dataPayload);
    } catch (error) {
      trackError('profile-update',error)

      const errorMessages = error?.error?.messages || {};
      const errorMessage = extractServerErrorMessage(error?.error || error);
      
      if (Object.keys(errorMessages).length > 0) {
        Object.entries(errorMessages).forEach(([_, {message, field}]) => {
          setError(field, { message: message as string });
        });
      }

      showErrorToast(
        errorMessage || "Error updating profile. Please try again."
      )
      
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <>
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="First Name"
            name="firstName"
            placeholder="Enter first name"
            keyboardType="default"
            value={field.value}
            showIcon="user"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors.firstName && errors.firstName.message}
          />
        )}
        name="firstName"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Last Name"
            name="lastName"
            placeholder="Enter last name"
            keyboardType="default"
            value={field.value}
            showIcon="user"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors.lastName && errors.lastName.message}
          />
        )}
        name="lastName"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Email"
            name="email"
            value={field.value}
            disabled
            keyboardType="email-address"
            showIcon="email"
            placeholder="Enter email address"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors.email && errors.email.message}
          />
        )}
        name="email"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Phone Number"
            name="phone"
            value={field.value}
            keyboardType="phone-pad"
            placeholder="Enter phone number"
            showIcon="phone"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors.phoneNumber && errors.phoneNumber.message}
          />
        )}
        name="phoneNumber"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <AutoSelectInputField
            {...field as any}
            label={genderQuestions().label}
            name={genderQuestions().name}
            value={field.value}
            placeholder={genderQuestions().placeholder}
            options={genderQuestions().options}
            showIcon={genderQuestions().showIcon}
            error={errors.gender && errors.gender.message}
            type="select"
          />
        )}
        name="gender"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <AutoSelectInputField
            {...field}
            label="Date of Birth"
            name="dob"
            value={field.value}
            placeholder={"Select Date of birth"}
            type="date"
            showIcon="calendar"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 60 }}
            error={errors.dob && errors.dob.message}
          />
        )}
        name="dob"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Address"
            name="address"
            value={field.value}
            placeholder="Enter address"
            keyboardType="default"
            showIcon="address"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 60 }}
            error={errors.address && errors.address.message}
          />
        )}
        name="address"
      />

      <Button
        onPress={handleSubmit(onSubmit)}
        text="Update Profile"
        extraStyles={styles.button}
        loading={loading}
      />
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    marginBottom: 60,
  },
});

export default ProfileSettingsForm;
