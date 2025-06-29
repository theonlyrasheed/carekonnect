import React, { useState } from "react";
import InactivityCounter from "./InactivityCounter";
import { useLogoutInactivity } from "@/hooks/useLogoutInactivity";

const InactivityTemplate: React.FC<React.PropsWithChildren<any>> = ({ children }) => {
  const [active, inactive] = useLogoutInactivity();
  const handleInactivityTimeout = async () => {
    await inactive();
  };

  const handleActivity = async () => {
    await active();
  };

  return (
    <>
      <InactivityCounter
        onActivityTimeout={handleActivity}
        onInactivityTimeout={handleInactivityTimeout}
      />
      {children}
    </>
  );
};

export default InactivityTemplate;
