import {
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  RefreshControl,
} from "react-native";
import React, { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import CustomSafeArea from "@/components/CustomSafeArea";

import { Platform } from "react-native";

import { useQuery } from "@tanstack/react-query";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";

import Spacer from "@/components/global/Spacer";
import useAutoScroll from "@/hooks/useAuthScroll";
import { fetchPatientDetailsById } from "@/services/patients.service";
import ExpertCardLandscape from "@/components/molecules/Doctors/ExpertCardLandscape";
import PatientVitals from "@/components/molecules/Doctors/PatientVitals";
import { patientRecords } from "@/store/patient/records";
import Specializations from "@/components/organisms/Patients/Specializations";
import ScreenSection from "@/components/global/ScreenSection";
import { APP_ROUTES } from "@/config/routes";
import AppointmentHistory from "@/components/molecules/Appointments/AppointmentHistory";

const PatientProfileScreen = () => {
  const { id } = useLocalSearchParams();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { scrollRef } = useAutoScroll();

  const result = useQuery({
    queryKey: ["patient", id],
    queryFn: () => fetchPatientDetailsById(id as string),
    enabled: !!id,
  });

  const onRefresh = () => {
    setIsRefreshing(true);
    try {
      result.refetch();
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const isNotFound = () => {
    const data = result?.data as unknown;
    if (data && typeof data === "string") {
      return data?.toLowerCase().includes("not found");
    }
    return false;
  };

  console.log("result", result?.data?.appointments);

  return (
    <CustomSafeArea removeTopSpacing>
      {isNotFound() && (
        <ErrorFallback message="We could not find the doctor you are looking for" />
      )}

      {result?.isPending && (
        <FullScreenLoader
          hideLoadingText
          size="small"
          heading=""
          loadingText=""
        />
      )}

      {result?.data && typeof result?.data !== "string" && (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={20}
          style={{ flex: 1 }}
        >
          <ScrollView
            style={styles.container}
            automaticallyAdjustKeyboardInsets
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
            }
            ref={scrollRef}
          >
            <ExpertCardLandscape patient={result?.data} />
            <Spacer space={38} />
            <PatientVitals userId={(id as string) || ""} />
            <Spacer space={38} />

            <Specializations
              specialties={patientRecords}
              patientId={(id as string) || undefined}
            />
            <Spacer space={38} />

            <ScreenSection
              sectionTitle="Appointment History"
              link={{
                text: "View All",
                href: {
                  pathname: APP_ROUTES.PATIENTS.MEDICAL_HISTORY,
                  params: { patientId: (id as string) || "" },
                },
              }}
            >
              <AppointmentHistory appointments={result?.data?.appointments} />
            </ScreenSection>
            <Spacer space={400} />
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </CustomSafeArea>
  );
};

export default PatientProfileScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  button: {
    marginTop: 20,
  },
  services: {
    marginVertical: 20,
  },
  reviews: {
    marginVertical: 20,
  },
});
