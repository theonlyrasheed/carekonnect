import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

const ScheduleCreatedSuccessfully = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <SuccessScreen
        successMesssageHeading="Successful!"
        successMesssageBody={`Your schedule has been saved successfully.`}
        buttonText="Go To Calendar"
        nextFunc={() => {
          router.push(APP_ROUTES.TIME_AVAILABILITY.CALENDAR);
        }}
      />
    </CustomSafeArea>
  );
};

export default ScheduleCreatedSuccessfully;
