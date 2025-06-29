import { View, Text } from "react-native";
import React from "react";
import HMOProviderForm from "@/components/forms/settings/HMOProviderForm";
import CustomSafeArea from "@/components/CustomSafeArea";
import { Form } from "react-hook-form";
import FormWrapper from "@/components/atoms/FormWrapper";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";

const HMOPayScreen = () => {
  const [savedHMO, setSavedHMO] = React.useState(false);
  const params = useLocalSearchParams();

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
              router.replace({pathname:ApplicationRoutes.PAYEMENTS.HMO_PAYMENT_SUCCESS, params})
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

export default HMOPayScreen;
