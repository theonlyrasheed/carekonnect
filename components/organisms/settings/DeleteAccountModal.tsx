import React from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
} from "react-native";
import SettingsModalContent from "../SettingsModalContent";
import { Colors } from "@/constants/Colors";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";

interface Props {
  proceedToDelete: boolean;
  setProceedToDelete: React.Dispatch<React.SetStateAction<boolean>>;
}

const AccountDeleteSchema = z.object({
  reason: z.string().min(10, "Reason must be at least 10 characters"),
});

const DeleteAccountModal = (props: Props) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(AccountDeleteSchema),
    defaultValues: {
      reason: "",
    },
  });
  const [openSuccess, setSuccess] = React.useState(false)

  const onSubmit: SubmitHandler<z.infer<typeof AccountDeleteSchema>> = async (
    payload
  ) => {
    console.log(payload);
    setSuccess(true)
  };

  return (
    <Modal
      visible={props.proceedToDelete}
      animationType="fade"
      transparent={true}
      onRequestClose={() => props.setProceedToDelete(false)}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.bottomModal}
      >
        {
          openSuccess ? <SettingsModalContent
          onAction={()=>{
            setSuccess(false)
            props.setProceedToDelete(false);
          }}
          title="Account Deletion"
          description={`You have requested to delete your account. This process typically takes between 30 to 60 days. A confirmation email will be sent to you shortly.`}
          actionText="Okay"
          actionBtnVariant="primary"
          titleStyle={{ color: Colors.BROWN.SIX, textAlign: "left" }}
          descriptionStyle={{ textAlign: "left" }}
          hasChildren
        ><></></SettingsModalContent> : 
        <SettingsModalContent
          onAction={handleSubmit(onSubmit)}
          title="Reason for Deleting"
          description="Kindly let us know why you are leaving us"
          actionText="Yes, Delete"
          actionBtnVariant="primary"
          titleStyle={{ color: Colors.BROWN.SIX, textAlign: "left" }}
          descriptionStyle={{ textAlign: "left" }}
          hasChildren
        >
          <Controller
            name="reason"
            control={control}
            render={({ field: { onChange, value } }) => (
              <MultilineTextInput
                value={value}
                onChangeText={onChange}
                placeholder="Enter reason..."
                errorMessage={errors.reason?.message}
              />
            )}
          />
        </SettingsModalContent>
        }
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default DeleteAccountModal;

const styles = StyleSheet.create({
  bottomModal: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});
