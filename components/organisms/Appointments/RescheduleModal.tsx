import React from "react";
import CustomModal from "@/components/global/CustomModal";
import RescheduleAppointmentCreate from "@/components/organisms/Appointments/RescheduleAppointmentCreate";
import { IAppointmentApi } from "@/interfaces/doctors";

type Props = {
  visible: boolean;
  onClose: () => void;
  appointment: IAppointmentApi | null;
  onRescheduleComplete?: () => void;
};

export default function RescheduleModal({
  visible,
  onClose,
  appointment,
  onRescheduleComplete,
}: Props) {
  return (
    <CustomModal
      isVisible={visible}
      onClose={onClose}
      title="Reschedule Appointment"
      extraStyles={{ height: "85%" }}
      displayContainerStyle={{
        flex: 1,
        width: "100%",
        flexDirection: "column",
      }}
    >
      <RescheduleAppointmentCreate
        appointment={appointment}
        onRescheduleComplete={onRescheduleComplete ?? onClose}
      />
    </CustomModal>
  );
}
