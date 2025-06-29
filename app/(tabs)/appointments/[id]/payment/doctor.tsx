import React from "react";
import { Dimensions } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import PaymentMethodsNew from "@/components/templates/Payment/PaymentMethods";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAppointmentById } from "@/services/appointment.service";
import EmptyFallback from "@/components/global/EmptyFallback";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import { IPaymentType } from "@/interfaces/payment";

const { width } = Dimensions.get("window");

const BookDoctorPaymentScreen = () => {
  const { id: appointmentId } = useLocalSearchParams();

  const appointment = useQuery({
    queryKey: ["fetchAppointmentById", appointmentId],
    queryFn: async () => {
      if (!appointmentId) throw new Error("No appointment ID");
      return fetchAppointmentById(appointmentId as string);
    },
  });

  const render = (): React.ReactNode => {
    if (!appointmentId) {
      return (
        <EmptyFallback
          title="This Appointment is currently not available."
          message="This Appointment is currently not available."
          messageStyle={{ fontSize: 15, width: width - 100 }}
        />
      );
    }

    if (appointment.isPending) {
      return <FullScreenLoader hideLoadingText heading="" size="small" />;
    }

    if (appointment.isError) {
      return (
        <ErrorFallback
          title="This Appointment is currently not available."
          message={
            appointment.error?.message ||
            "This Appointment is currently not available."
          }
        />
      );
    }

    const paymentConfig = {
      type: "appointment" as IPaymentType,
      entityId: appointmentId as string,
    };

    return <PaymentMethodsNew paymentConfig={paymentConfig} />;
  };

  return <CustomSafeArea removeTopSpacing>{render()}</CustomSafeArea>;
};

export default BookDoctorPaymentScreen;
