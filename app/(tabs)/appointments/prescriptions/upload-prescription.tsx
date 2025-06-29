import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import FormWrapper from "@/components/atoms/FormWrapper";
import UploadPrescriptionForm from "@/components/forms/appointments/prescriptions/UploadPrescription";

const UploadPrescriptionScreen = () => {
  return (
    <CustomSafeArea>
      <FormWrapper>
        <UploadPrescriptionForm />
      </FormWrapper>
    </CustomSafeArea>
  );
};

export default UploadPrescriptionScreen;
