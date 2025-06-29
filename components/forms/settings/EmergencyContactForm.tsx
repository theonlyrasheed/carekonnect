import { View, StyleSheet } from "react-native";
import React, { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EmergencyContactSchema } from "@/schemas/settings/emergency-contact";
import { z } from "zod";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToast from "@/hooks/useToast";
import {
  extractServerErrorMessage,
  transformPhoneNumber,
} from "@/utils/general";
import {
  createEmergencyContact,
  fetchEmergencyContacts,
  updateEmergencyContact,
} from "@/services/emergecy.service";

const EmergencyContactForm = () => {
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const { showSuccessToast, showErrorToast } = useToast();
  const [format, setFormat] = useState<"create" | "update">("create");
  const [latestEmergencyContactId, setLatestEmergencyContactId] = useState("");

  const emergencyContacts = useQuery({
    queryKey: ["emergencyContacts"],
    queryFn: fetchEmergencyContacts,
  });

  const mutation = useMutation({
    mutationFn:
      format === "create" ? createEmergencyContact : updateEmergencyContact,
    onMutate: () => {
      setLoading(true);
    },
    onSuccess: async (data) => {
        queryClient.invalidateQueries({ queryKey: ["emergencyContacts"] });
        showSuccessToast(
          "Success!",
          "Your emergency contact details have been saved successfully!"
        );
      },
    onError: (error: any) => {
      console.log('error extracted from component:', extractServerErrorMessage(error));
      showErrorToast("Error!",
        extractServerErrorMessage(error) ||
          "Error updating emergency contact. Please try again."
      );
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(EmergencyContactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      relationship: "",
    },
  });

  React.useEffect(() => {
    if (
      !emergencyContacts?.data?.length ||
      !Array.isArray(emergencyContacts?.data)
    ) {
      setFormat("create");
      return;
    }

    const latestEmergencyContact = emergencyContacts?.data?.slice(-1)?.[0];
    setFormat("update");
    setLatestEmergencyContactId(latestEmergencyContact?.id);

    const firstName = latestEmergencyContact?.name?.split(" ")?.[0];
    const lastName = latestEmergencyContact?.name?.split(" ")?.[1];

    setValue("firstName", firstName || "");
    setValue("lastName", lastName || "");
    setValue("email", latestEmergencyContact?.email || "");
    setValue("phone", latestEmergencyContact?.phone || "");
    setValue("relationship", latestEmergencyContact?.relationship || "");
  }, [emergencyContacts.data]);

  React.useEffect(() => {
    console.log("Emergency Contacts Data:", emergencyContacts.data);
  }, [emergencyContacts.data]);

  const onSubmit: SubmitHandler<
    z.infer<typeof EmergencyContactSchema>
  > = async (payload) => {
    try {
      setLoading(true);
      const transformedPhone = transformPhoneNumber(payload.phone);

      if (format === "update" && !latestEmergencyContactId) {
        showErrorToast("Error!", "Emergency contact id is required.");
        return;
      }

      const dataPayload = {
        phone: transformedPhone || "",
        email: payload.email || "",
        name: `${payload.firstName} ${payload.lastName}` || "",
        relationship: payload?.relationship || "",
        emergencyId: latestEmergencyContactId || "",
      };

      await mutation.mutateAsync(dataPayload);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="First Name"
            name="firstName"
            keyboardType="default"
            showIcon="user"
            placeholder="Enter first name"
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
            keyboardType="default"
            showIcon="user"
            placeholder="Enter last name"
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
            label="Relationship"
            name="relationship"
            keyboardType="default"
            showIcon="user"
            placeholder="Enter relationship"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.relationship?.message}
          />
        )}
        name="relationship"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Email"
            name="email"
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
            label="Phone"
            name="phone"
            keyboardType="phone-pad"
            placeholder="Enter phone number"
            showIcon="phone"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 60 }}
            error={errors.phone && errors.phone.message}
          />
        )}
        name="phone"
      />

      <Button
        text="Save Emergency Contact"
        onPress={handleSubmit(onSubmit)}
        extraStyles={styles.button}
        loading={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    marginBottom: 60,
  },
});

export default EmergencyContactForm;
