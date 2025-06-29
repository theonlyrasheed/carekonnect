import { View, StyleSheet, Text } from "react-native";
import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { HMOProviderSchema } from "@/schemas/settings/hmo-provider";
import { z } from "zod";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";
import Checkbox from "@/components/global/Inputs/Checkbox";
import FeaturedPlayListIcon from "@/assets/icons/FeaturedPlayList";
import { Colors } from "@/constants/Colors";
import PolicyIcon from "@/assets/icons/Policy";
import CreditCardIcon from "@/assets/icons/CreditCard";
import { ViewStyle } from "react-native";
import { IHMOProvider } from "@/interfaces/general";
import SelectInput from "@/components/global/Inputs/SelectInput";
import { FontAwesome } from "@expo/vector-icons";
import hmoService from "@/services/hmo.service";
import { useMutation, useQuery } from "@tanstack/react-query";
import { IHmoPayload } from "@/interfaces/hmo";
import { useUser } from "@/hooks/useUser";
import type { IHmoProvider } from "@/interfaces/hmo";
import DynamicField from "@/components/global/Inputs";
import signUpValidationSchema from "@/schemas/auth/sign-up";
import { DateInput } from "@/molecules/Input/DateInput";
import OverlayInput from "@/molecules/Input/CountryInput";
import toast from "@/libs/toast";

interface Props {
  buttonText?: string;
  showSetAsDefault?: boolean;
  buttonStyles?: ViewStyle;
  hmoProvider?: IHMOProvider;
  topText?: string;
  errorText?: string;
  handleButtonPress?: () => void;
}

const HMOProviderForm = ({ showSetAsDefault = true, ...props }: Props) => {
  const [asDefault, setAsDefault] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const { user, refreshUserData } = useUser();
  const [providers, setProviders] = useState<
    { label: string; value: string }[]
  >([]);

  console.log(
    {
      provider: user?.hmo?.providerName || "",
      policyNumber: user?.hmo?.hmoNo || "",
      membershipID: user?.hmo?.hmoNo || "",
      planName: user?.hmo?.planName || "",
      dateOfBirth: user?.hmo?.dateOfBirth || "",
      phoneNumber: user?.hmo?.phoneNumber || "",
    },
    "user",
  );
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(HMOProviderSchema),
    defaultValues: {
      provider: user?.hmo?.providerName || "",
      policyNumber: user?.hmo?.hmoNo || "",
      membershipID: user?.hmo?.hmoNo || "",
      planName: user?.hmo?.planName || "",
      dateOfBirth: user?.hmo?.dateOfBirth || "",
      phoneNumber: user?.hmo?.phoneNumber || "",
    },
  });

  const toggleDefaultProvider = () => {
    setAsDefault(!asDefault);
  };

  const hmoQuery = useQuery({
    queryKey: ["hmo-providers"],
    queryFn: hmoService.getHMOProviders,
  });

  // if(!hmoQuery.isPending) console.log("hmoQuery: ", hmoQuery?.data?.data)

  useEffect(() => {
    refreshUserData();
    if (!hmoQuery.isPending)
      setProviders(
        hmoQuery?.data?.data?.map((provider: IHmoProvider) => {
          return { label: provider?.name, value: provider?.name };
        }),
      );
  }, [hmoQuery?.data]);

  const { mutate, isPending } = useMutation({
    mutationKey: ["patient-hmo-providers"],
    mutationFn: (payload: IHmoPayload) => {
      return hmoService.updateHMO(payload);
    },
    onSuccess: async (res: any) => {
      await refreshUserData();
      toast.success("HMO account verification successful.");
      console.log("hmo res: ", res);
    },
    onError: (err: any) => {
      toast.error("HMO account verification failed.");
      console.log("err: ", err);
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof HMOProviderSchema>> = async (
    data,
  ) => {
    if (props.handleButtonPress) {
      props.handleButtonPress();
    }
    const payload = { ...data, hmoNo: data?.policyNumber };
    Reflect.deleteProperty(payload, "policyNumber");
    console.log("payload: ", payload);
    mutate(payload);
  };

  useEffect(() => {
    setValue("provider", props.hmoProvider?.providerName || "");
    setValue("policyNumber", props.hmoProvider?.policyNumber || "");
    // setValue("membershipID", props.hmoProvider?.membershipID || "");
    setValue("planName", props.hmoProvider?.planName || "");
  }, [
    props.hmoProvider?.providerName,
    props.hmoProvider?.policyNumber,
    // props.hmoProvider?.membershipID,
    props.hmoProvider?.planName,
  ]);

  return (
    !hmoQuery.isPending && (
      <View>
        {props.errorText && (
          <Text style={styles.topText}>{props.errorText}</Text>
        )}

        <Controller
          control={control}
          render={({ field }) => (
            <OverlayInput
              label={"HMO Provider"}
              options={providers}
              placeholder="Choose a plan"
              value={selectedPlan}
              showIcon="business"
              setFieldValue={(value) => {
                setSelectedPlan(value as string);
                field.onChange(value);
              }}
              errorMessage={errors.provider?.message}
            />
          )}
          name="provider"
        />

        <Controller
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="Policy Number"
              name="policyNumber"
              keyboardType="default"
              value={field.value}
              disabled={props.hmoProvider ? true : false}
              iconSvg={<PolicyIcon />}
              hideIcon={props.hmoProvider ? true : false}
              onChangeText={field.onChange}
              containerViewStyle={{ marginBottom: 20 }}
              error={errors.policyNumber && errors.policyNumber.message}
            />
          )}
          name="policyNumber"
        />

        {/*<Controller*/}
        {/*  control={control}*/}
        {/*  render={({ field }) => (*/}
        {/*    <Input*/}
        {/*      {...field}*/}
        {/*      label="Plan Name"*/}
        {/*      name="planName"*/}
        {/*      keyboardType="default"*/}
        {/*      value={field.value}*/}
        {/*      disabled={props.hmoProvider ? true : false}*/}
        {/*      iconSvg={<FeaturedPlayListIcon color={Colors.light.text} />}*/}
        {/*      // hideIcon={props.hmoProvider ? true : false}*/}
        {/*      onChangeText={field.onChange}*/}
        {/*      containerViewStyle={{ marginBottom: 20 }}*/}
        {/*      error={errors.planName && errors.planName.message}*/}
        {/*    />*/}
        {/*  )}*/}
        {/*  name="planName"*/}
        {/*/>*/}

        <Controller
          control={control}
          name="dateOfBirth"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <DateInput
              onChange={onChange}
              name="dateOfBirth"
              type="year"
              label="Date of birth"
              value={value}
              error={error?.message}
              containerViewStyle={{ marginBottom: 20 }}
            />
          )}
        />

        <Controller
          control={control}
          name="phoneNumber"
          render={({ field }) => (
            <Input
              {...field}
              label="Phone Number"
              name="phoneNumber"
              keyboardType="phone-pad"
              value={field.value}
              disabled={props.hmoProvider ? true : false}
              showIcon="phone"
              // hideIcon={props.hmoProvider ? true : false}
              onChangeText={field.onChange}
              onChange={field.onChange}
              containerViewStyle={{ marginBottom: 20 }}
              error={errors.phoneNumber && errors.phoneNumber.message}
            />
          )}
        />

        {showSetAsDefault && (
          <View style={{ marginBottom: 20 }}>
            <Checkbox
              label="Set as your default provider"
              action={toggleDefaultProvider}
              isChecked={asDefault}
            />
          </View>
        )}

        {props.errorText && (
          <Text style={styles.errorText}>{props.errorText}</Text>
        )}

        <Button
          text={props.buttonText || "Update HMO Provider"}
          backgroundColor={Colors.GREEN.ELEVEN}
          onPress={handleSubmit(onSubmit)}
          extraStyles={[styles.button, props.buttonStyles]}
          loading={isPending}
        />
      </View>
    )
  );
};

const styles = StyleSheet.create({
  button: {
    marginBottom: 60,
  },

  topText: {
    marginBottom: 20,
    color: Colors.OTHERS.KYOTO_HOUSE,
    fontWeight: "500",
    fontSize: 14,
  },
  errorText: {
    marginBottom: 20,
    color: Colors.OTHERS.KISS_OF_A_VAMPIRE,
    fontWeight: "500",
    fontSize: 14,
  },
});

export default HMOProviderForm;
