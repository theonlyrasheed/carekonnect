import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import CustomModal from "@/components/global/CustomModal";
import { Colors } from "@/constants/Colors";
import Input from "@/components/global/Inputs/TextInput";
import { Feather } from "@expo/vector-icons";
import { Controller, useForm } from "react-hook-form";

interface Props {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}
const CancelAppointment = ({ openModal, setOpenModal }: Props) => {
  const { control } = useForm();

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
      >
        <>
          <Text
            style={[
              styles.cancelText,
              {
                marginBottom: 20,
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "center",
              },
            ]}
          >
            Cancel Appointment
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
        </>
      </CustomModal>
    </View>
  );
};

const styles = StyleSheet.create({
  cancelTextContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10,
  },
  cancelText: {
    color: Colors.OTHERS.HEARTWARMING,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
});

export default CancelAppointment;
