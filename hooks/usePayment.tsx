import { useMutation } from "@tanstack/react-query";
import { triggerPayment } from "@/services/payment.service";
import * as WebBrowser from "expo-web-browser";
import { Alert } from "react-native";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import {
  FlutterwaveResponse,
  IPaymentProvider,
  IPaymentType,
  PaystackResponse,
} from "@/interfaces/payment";

interface UsePaymentProps {
  paymentType: IPaymentType;
  entityId: string;
  provider?: IPaymentProvider;
  onSuccess?: (response: PaymentResponse) => void;
  onError?: (error: any) => void;
  payload?: Record<string, any>;
}

interface UsePaymentReturn {
  initiatePayment: () => Promise<void>;
  isPending: boolean;
  error: Error | null;
}

export const usePayment = ({
  paymentType,
  entityId,
  provider = "paystack",
  onSuccess,
  onError,
  payload,
}: UsePaymentProps): UsePaymentReturn => {
  const buildPayload = () => {
    const basePayload = {
      provider,
      ...payload,
    };

    switch (paymentType) {
      case "appointment":
        return { ...basePayload, appointmentId: entityId };
      default:
        return basePayload;
    }
  };

  const handleSuccessRedirect = (
    reference: string,
    authorizationUrl?: string,
  ) => {
    router.push({
      pathname: ApplicationRoutes.PAYEMENTS.VERIFY_PAYMENT,
      params: { reference, paymentType, authorizationUrl },
    });
  };

  const getAuthorizationUrl = (
    response: PaymentResponse,
  ): string | undefined => {
    switch (provider) {
      case "paystack":
        return (response as unknown as PaystackResponse)?.data
          ?.authorization_url;
      //   case "flutterwave":
      //     return (response as FlutterwaveResponse)?.link;
      default:
        return undefined;
    }
  };

  const getReference = (response: PaymentResponse): string => {
    switch (provider) {
      case "paystack":
        return (response as unknown as PaystackResponse).reference;
      case "flutterwave":
        return (response as unknown as FlutterwaveResponse).tx_ref;
    }
  };

  const {
    mutateAsync: initiatePaymentApi,
    isPending,
    error,
  } = useMutation({
    mutationFn: (payload: any) => triggerPayment(payload),
    onSuccess: async (response: PaymentResponse) => {
      const authorizationUrl = getAuthorizationUrl(response);

      // alert("authorizationUrl" + authorizationUrl);
      if (authorizationUrl) {
        // const result = await WebBrowser.openBrowserAsync(authorizationUrl, {
        //   presentationStyle: WebBrowser.WebBrowserPresentationStyle.FORM_SHEET,
        //   dismissButtonStyle: "done",
        //   enableDefaultShareMenuItem: true,
        // });

        onSuccess?.(response);
        handleSuccessRedirect(getReference(response), authorizationUrl);
      }
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error.data?.message ||
        error?.message ||
        "Failed to initiate payment. Please try again.";

      Alert.alert("Payment Error", errorMessage);
      onError?.(error);
    },
  });

  const initiatePayment = async () => {
    if (!entityId) {
      Alert.alert("Error", "Payment information is incomplete");
      return;
    }

    try {
      const payload = buildPayload();
      await initiatePaymentApi(payload);
    } catch (error) {
      console.error("Payment initiation failed:", error);
      throw error;
    }
  };

  return {
    initiatePayment,
    isPending,
    error,
  };
};
