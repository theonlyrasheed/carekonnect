import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  RefreshControl,
  Text,
} from "react-native";
import React, { useState } from "react";
import DoctorsCardHorizontal from "@/components/molecules/Doctors/ExpertCardLandscape";
import { router, useLocalSearchParams } from "expo-router";
import RateCard from "@/components/molecules/Doctors/RateCard";
// import AboutDoctor from "@/components/organisms/Patients/About";
import CustomSafeArea from "@/components/CustomSafeArea";
import TopNavigation from "@/components/navigation/TopNavTabs";
import Button from "@/components/global/Button";
import DoctorsReviews from "@/components/molecules/Doctors/Review";
import DoctorServices from "@/components/molecules/Doctors/Services";
import { Platform } from "react-native";
import ApplicationRoutes from "@/config/routes";
import { fetchDoctorById } from "@/services/doctors.service";
import { useMutation, useQueries, useQuery } from "@tanstack/react-query";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import EmptyFallback from "@/components/global/EmptyFallback";
import {
  extractAndJoinValuesByKey,
  extractServerErrorMessage,
} from "@/utils/general";
import {
  createReview,
  fetchReviewsForDoctor,
} from "@/services/reviews.service";
import {
  bookAppointment,
  IBookAppointmentPayload,
} from "@/services/appointment.service";
import useToast from "@/hooks/useToast";
import { IAppointmentSlotEntry } from "@/interfaces/appointments";
import Spacer from "@/components/global/Spacer";
import useAutoScroll from "@/hooks/useAuthScroll";
import { calculateDistance } from "@/utils/location";
import { useUser } from "@/hooks/useUser";
import { IUser } from "@/interfaces/user-account";
import ReviewModal from "@/components/organisms/Appointments/ReviewModal";
import { IReviewFormValues, IReviewRating } from "@/interfaces/review";
import { ThemedText } from "@/components/atoms/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useForm } from "react-hook-form";
import useReview from "@/hooks/useReview";
import { fetchPatientDetailsById } from "@/services/patients.service";
import ExpertCardLandscape from "@/components/molecules/Doctors/ExpertCardLandscape";
import PatientVitals from "@/components/molecules/Doctors/PatientVitals";
import { patientRecords } from "@/store/patient/records";
import Specializations from "@/components/organisms/Patients/Specializations";
import PatientMedicalHistory from "@/components/organisms/Patients/MedicalHistory";

enum TABS {
  ABOUT = "About",
  REVIEW = "Review",
  SERVICES = "Services",
}

const DoctorProfileScreen = () => {
  const { id } = useLocalSearchParams();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { scrollRef, scrollToPosition } = useAutoScroll();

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
            <ExpertCardLandscape
              patient={result?.data}
              wrapperViewStyle={{ marginBottom: 20 }}
            />
            <PatientVitals userId={(id as string) || ""} />
            <Specializations specialties={patientRecords} />
            <PatientMedicalHistory />
            <Spacer space={400} />
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </CustomSafeArea>
  );
};

export default DoctorProfileScreen;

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
