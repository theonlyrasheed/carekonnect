import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

const AcceptedSuccessfully = () => {
  const { firstname, lastname } = useLocalSearchParams();

  return (
    <CustomSafeArea removeTopSpacing>
      <SuccessScreen
        successMesssageHeading="Successful!"
        successMesssageBody={`Your appointment with ${firstname} ${lastname} has been 
scheduled successfully. A notification will be sent to
your patient.`}
        buttonText="Go Home"
        nextFunc={() => {
          router.push(APP_ROUTES.HOME.INDEX);
        }}
      />
    </CustomSafeArea>
  );
};

export default AcceptedSuccessfully;
