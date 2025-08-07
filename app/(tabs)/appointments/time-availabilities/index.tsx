import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import AppointmentDuration from "@/components/organisms/AppointmentDuration";
import { Colors } from "@/constants/Colors";
import { DateTime } from "luxon";
import { DateType } from "react-native-ui-datepicker";
import useToast from "@/hooks/useToast";
import { useUser } from "@/hooks/useUser";
import { useMutation } from "@tanstack/react-query";
import { createAvailabilities } from "@/services/availabilities.service";
import Button from "@/components/global/Button";
import { extractServerErrorMessage } from "@/utils/general";
import { APP_ROUTES } from "@/config/routes";
import { router } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import TitleText from "@/components/atoms/Doctor/TitleText";

const CreateAppointScreen = () => {
  const [selectedDuration, setSelectedDuration] = React.useState(0);
  const [selectedDate, setSelectedDate] = useState<DateType>();
  const { showErrorToast, showSuccessToast } = useToast();
  const { user } = useUser();

  const mutation = useMutation({
    mutationFn: createAvailabilities,
    onSuccess: (data) => {
      showSuccessToast("Success", "Appointment created successfully.");
      router.push(APP_ROUTES.APPOINTMENTS.CREATED_SUCCESSFULLY);
    },
    onError: (error) => {
      console.log("failed time available", error);
      showErrorToast(
        "Error",
        extractServerErrorMessage(error) || "Failed to create appointment."
      );
      //   console.error("Error creating appointment:", error);
    },
  });

  const handleDateSelect = ({ date }: { date: DateType }) => {
    setSelectedDate(date);
  };

  const getPayload = () => {
    if (!selectedDate) {
      showErrorToast("Error", "Please select a date for the appointment.");
      return;
    }
    if (!selectedDuration) {
      showErrorToast("Error", "Please select a duration for the appointment.");
      return;
    }
    if (!user?.id) {
      showErrorToast("Error", "User ID is not available.");
      return;
    }
    const endDateTime = DateTime.fromJSDate(new Date(selectedDate as string))
      .plus({
        minutes: selectedDuration,
      })
      .toISO();

    const payload = {
      timeAvailabilities: [
        {
          userId: user.id,
          startDateTime: selectedDate as string,
          endDateTime: endDateTime as string,
          duration: selectedDuration,
          isRecurring: false,
          recurringDays: null,
          isAvailable: true,
          createdByAdmin: false,
          notes: "Available for meetings in the morning.",
          fee: 12000,
          followUpFee: 5000,
          specializedFee: 3000,
        },
      ],
    };

    mutation.mutate(payload);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container}>
        <Spacer space={30} />
        <TitleText title="Select Date" />

        <CustomDatePicker
          mode="single"
          value={selectedDate}
          showOutsideDays={false}
          onChange={handleDateSelect}
          minDate={new Date()}
        />
        {selectedDate && (
          <AppointmentDuration
            selectedDuration={selectedDuration}
            setSelectedDuration={setSelectedDuration}
          />
        )}

        <Button
          text="Save Availability"
          onPress={getPayload}
          disabled={!selectedDate || !selectedDuration}
          loading={mutation.isPending}
          extraStyles={{ marginTop: 20 }}
        />
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});

export default CreateAppointScreen;
