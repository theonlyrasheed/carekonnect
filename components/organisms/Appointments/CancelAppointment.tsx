import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import CustomModal from "@/components/global/CustomModal";
import { Colors } from "@/constants/Colors";
import Input from "@/components/global/Inputs/TextInput";
import { Feather } from "@expo/vector-icons";
import { Controller, useForm } from "react-hook-form";
import Button from "@/components/global/Button";
import { useMutation } from "@tanstack/react-query";
import { cancelAppointment } from "@/services/appointment.service";
import useToast from "@/hooks/useToast";
import { extractServerErrorMessage } from "@/utils/general";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

interface Props {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  appointmentId: string;
  firstname?: string;
  lastname?: string;
}
const CancelAppointment = ({
  openModal,
  setOpenModal,
  appointmentId,
  firstname,
  lastname,
}: Props) => {
  const { control, watch } = useForm();
  const reasonValue = watch("reason");
  const { showSuccessToast, showErrorToast } = useToast();

  const mutation = useMutation({
    mutationFn: cancelAppointment,
    onSuccess: async () => {
      showSuccessToast(
        "Success",
        "Your appointment has been successfully cancelled."
      );
      setOpenModal(false);

      router.push({
        pathname: APP_ROUTES.SUCCESS_SCREEN.APPOINTMENTS.CANCELLED,
        params: {
          firstname,
          lastname,
        },
      });
    },
    onError: (error) => {
      showErrorToast(
        "Error",
        extractServerErrorMessage(error) ||
          "Failed to cancel appointment. Please try again."
      );
      console.error("Error cancelling appointment:", error);
    },
  });

  const onSubmit = () => {
    if (!reasonValue || reasonValue.length < 5) {
      showErrorToast(
        "Error",
        "Reason for cancellation must be at least 5 characters."
      );
      return;
    }
    if (!appointmentId) {
      showErrorToast("Error", "Appointment ID is required.");
      return;
    }
    mutation.mutate({
      reason: reasonValue,
      appointmentId: appointmentId,
    });
  };

  return (
    <View>
      <TouchableOpacity
        onPress={() => setOpenModal(!openModal)}
        style={styles.cancelTextContainer}
      >
        <Text style={styles.cancelText}>Cancel Appointment</Text>
      </TouchableOpacity>
      <CustomModal
        isVisible={openModal}
        onClose={() => setOpenModal(false)}
        displayContainerStyle={styles.modalDisplayContainer}
      >
        <View>
          <Text
            style={[
              styles.cancelText,
              {
                marginBottom: 20,
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "center",
                textDecorationLine: "none",
              },
            ]}
          >
            Cancel Appointment
          </Text>
          <Text style={styles.reasonDescription}>
            Kindly give a reason for cancelling this appointment
          </Text>
          <Controller
            control={control}
            rules={{
              required: "Reason for cancellation is required",
              minLength: {
                value: 5,
                message:
                  "Reason for cancellation should be at least 5 characters",
              },
            }}
            name="reason"
            render={({
              field: { value, onChange, onBlur },
              fieldState: { error },
            }) => (
              <Input
                label="Enter your reason for cancellation"
                iconSvg={
                  <Feather
                    name="edit-2"
                    size={24}
                    color={Colors.GREEN.ELEVEN}
                  />
                }
                name="reason"
                onChangeText={onChange}
                keyboardType="default"
                type="default"
                value={value}
                onBlur={onBlur}
                error={error?.message}
                secure={false}
                inputStyles={{ height: 100 }}
                multiline={true}
                numberOfLines={10}
              />
            )}
          />
          <Button
            text="Go Back"
            onPress={() => setOpenModal(false)}
            extraStyles={{
              marginTop: 50,
              marginBottom: 10,
            }}
          />
          <Button
            text="Cancel Appointment"
            variant="danger"
            onPress={onSubmit}
            disabled={!reasonValue || reasonValue.length < 5}
            loading={mutation.isPending}
          />
        </View>
      </CustomModal>
    </View>
  );
};

const styles = StyleSheet.create({
  cancelTextContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBlock: 30,
  },
  cancelText: {
    color: Colors.OTHERS.HEARTWARMING,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  modalDisplayContainer: {
    flexDirection: "column",
    gap: 20,
    width: "100%",
    paddingHorizontal: 20,
  },
  reasonDescription: {
    color: Colors.BROWN.SIX,
    fontSize: 14,
    marginBottom: 50,
    textAlign: "center",
    fontWeight: "400",
  },
});

export default CancelAppointment;
