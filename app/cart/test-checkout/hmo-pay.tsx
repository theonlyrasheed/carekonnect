import { View, Text } from "react-native";
import React from "react";
import HMOProviderForm from "@/components/forms/settings/HMOProviderForm";
import CustomSafeArea from "@/components/CustomSafeArea";
import { Form } from "react-hook-form";
import FormWrapper from "@/components/atoms/FormWrapper";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";

const MedicineCartHMOPayScreen = () => {
  const [savedHMO, setSavedHMO] = React.useState(false);

  return (
    <CustomSafeArea>
      <FormWrapper>
        {savedHMO ? (
          <HMOProviderForm
            buttonText="Proceed"
            //           topText="Your HMO plan is not linked yet.
            // Kindly link your HMO by filling this form."
            //           errorText="Your HMO plan does not cover this lab test.
            // Kindly contact your HMO provider for further details"
            hmoProvider={{
              providerName: "Provider Name",
              policyNumber: "123456",
              membershipID: "Membership ID",
              planName: "Plan Name",
            }}
            showSetAsDefault={false}
            buttonStyles={{ marginTop: 20 }}
            handleButtonPress={() =>
              router.push(ApplicationRoutes.CART.CHECKOUT.TEST.CONFIRM_PAYMENT_LOADING as RelativePathString)
            }
          />
        ) : (
          <HMOProviderForm
            buttonText="Save & Continue"
            handleButtonPress={() => setSavedHMO(true)}
          />
        )}
      </FormWrapper>
    </CustomSafeArea>
  );
};

export default MedicineCartHMOPayScreen;
