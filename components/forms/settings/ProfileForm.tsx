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
import { updateDoctorProfile } from "@/services/doctors.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
import { Text } from "react-native";
import { Colors } from "@/constants/Colors";
import { fetchSpecializations } from "@/services/doctors.service";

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
    mutationFn: updateDoctorProfile,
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
          "Error updating profile. Please try again."
      );
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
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
      specialization:
        (user?.doctorDetails?.specializations?.[0]?.id as string) || "",
      qualification: (user?.doctorDetails?.certifications as string) || "",
      experience:
        (user?.doctorDetails?.yearsOfExperience?.toString() as string) || "",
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
    setValue(
      "specialization",
      (user?.doctorDetails?.specializations?.[0]?.id as string) || ""
    );
    setValue(
      "qualification",
      (user?.doctorDetails?.certifications as string) || ""
    );
    setValue(
      "experience",
      (user?.doctorDetails?.yearsOfExperience?.toString() as string) || ""
    );
  }, [user]);

  // Fetch specializations for selector
  const { data: specializationData } = useQuery({
    queryKey: ["specializations"],
    queryFn: fetchSpecializations,
    staleTime: 5 * 60 * 1000,
  });
  const specializationOptions = (specializationData || [])?.map((s: any) => ({
    label: s?.name ?? s?.value,
    value: s?.id,
  }));

  const onSubmit: SubmitHandler<z.infer<typeof ProfileUpdateSchema>> = async (
    payload
  ) => {
    let url;
    try {
      setLoading(true);
      if (props.uploadProfileImage && props.pickedImage) {
        url = await props.uploadProfileImage();
      }
      const transformedPhone = transformPhoneNumber(payload.phoneNumber);

      // Only send fields allowed by backend validator and present in UI
      const dataPayload: Record<string, any> = {
        phoneNumber: transformedPhone,
        avatarUrl: url || user?.profile?.avatarUrl,
        address: payload.address || user?.address,
        lastName: payload.lastName || user?.lastName,
        firstName: payload.firstName || user?.firstName,
        dob: payload.dob || user?.dob,
      };

      // Professional fields from UI
      if (payload?.experience) {
        const num = parseInt(String(payload.experience).replace(/[^0-9]/g, ""), 10);
        if (!isNaN(num)) dataPayload.yearsOfExperience = num;
      }
      if (payload?.qualification) {
        dataPayload.certifications = payload.qualification;
      }
      if (payload?.specialization) {
        dataPayload.specializations = [payload.specialization];
      }

      if (!url && props.uploadErrorMsg) {
        showErrorToast("Error", props.uploadErrorMsg);
        return;
      }

      await mutation.mutateAsync(dataPayload);
    } catch (err) {
      const error: any = err as any;
      trackError("profile-update", error as any);

      const errorMessages: any =
        error?.response?.data?.errors || error?.error?.messages || {};
      const errorMessage = extractServerErrorMessage(error?.response?.data || error);

      if (errorMessages && typeof errorMessages === "object") {
        Object.values(errorMessages).forEach((val: any) => {
          const field = (val?.field as string) || undefined;
          const message = (val?.message as string) || undefined;
          if (field && message) setError(field as any, { message });
        });
      }

      showErrorToast(errorMessage || "Error updating profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <View>
        <Text style={styles.title}>Personal Details</Text>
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
          name="gender"
          render={({ field }) => (
            <AutoSelectInputField
              name={genderQuestions().name}
              label={genderQuestions().label}
              value={field.value as any}
              placeholder={genderQuestions().placeholder}
              options={genderQuestions().options}
              showIcon={genderQuestions().showIcon}
              error={errors.gender && errors.gender.message}
              type="select"
              handleChange={(val: any) => field.onChange(val)}
            />
          )}
        />
        <Controller
          control={control}
          name="dob"
          render={({ field }) => (
            <AutoSelectInputField
              name="dob"
              label="Date of Birth"
              value={field.value as any}
              placeholder={"Select Date of birth"}
              type="date"
              showIcon="calendar"
              // DateInput expects handleChange to receive a formatted date string
              handleChange={(val: any) => field.onChange(val)}
              // @ts-ignore container style passthrough
              containerViewStyle={{ marginBottom: 60 }}
              error={errors.dob && errors.dob.message}
            />
          )}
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
      </View>
      <View>
        <Text style={styles.title}>Professional Details</Text>
        <Controller
          control={control}
          name="specialization"
          render={({ field }) => (
            <AutoSelectInputField
              name="specialization"
              label="Specialization"
              value={field.value as any}
              placeholder="Select specialization"
              options={specializationOptions}
              error={errors?.specialization && (errors as any)?.specialization?.message}
              type="selector"
              handleChange={(val: any) => field.onChange(val)}
            />
          )}
        />
        <Controller
          control={control}
          name="qualification"
          render={({ field }) => (
            <Input
              {...field}
              label="Qualifications"
              name="qualification"
              value={field.value}
              placeholder="e.g. MBBS, MD"
              keyboardType="default"
              onChangeText={field.onChange}
              containerViewStyle={{ marginBottom: 20 }}
              error={(errors as any)?.qualification?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="experience"
          render={({ field }) => (
            <Input
              {...field}
              label="Experience (years)"
              name="experience"
              value={field.value}
              placeholder="e.g. 5"
              keyboardType="number-pad"
              onChangeText={field.onChange}
              containerViewStyle={{ marginBottom: 60 }}
              error={(errors as any)?.experience?.message}
            />
          )}
        />
      </View>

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
  title: {
    fontWeight: "600",
    color: Colors.BROWN.SIX,
    fontSize: 18,
    marginBottom: 20,
  },
});

export default ProfileSettingsForm;
