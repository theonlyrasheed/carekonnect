import React, { useEffect } from "react";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import { RelativePathString, router, useLocalSearchParams } from "expo-router";

const ConfirmPaymentTemplate = ({
    nextUrl
}: {
    nextUrl: RelativePathString
}) => {
  const params = useLocalSearchParams();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      router.push({ pathname:nextUrl as RelativePathString, params });
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <FullScreenLoader
    heading="Confirming, please hold on..."
    />
  );
};

export default ConfirmPaymentTemplate;
