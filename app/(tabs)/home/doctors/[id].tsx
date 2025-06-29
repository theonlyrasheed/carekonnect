import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  RefreshControl,
  Text,
} from "react-native";
import React, { useState } from "react";
import DoctorsCardHorizontal from "@/components/molecules/Doctors/DoctorsCardHorizontal";
import { router, useLocalSearchParams } from "expo-router";
import RateCard from "@/components/molecules/Doctors/RateCard";
import AboutDoctor from "@/components/organisms/Doctors/About";
import CustomSafeArea from "@/components/CustomSafeArea";
import TopNavigation from "@/components/navigation/TopNavTabs";
import Button from "@/components/global/Button";
import DoctorsReviews from "@/components/molecules/Doctors/Review";
import DoctorServices from "@/components/molecules/Doctors/Services";
import { Platform } from "react-native";
import ApplicationRoutes from "@/config/routes";
import { fetchDoctorById } from "@/services/doctors.service";
import { useMutation, useQueries } from "@tanstack/react-query";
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

enum TABS {
  ABOUT = "About",
  REVIEW = "Review",
  SERVICES = "Services",
}

const DoctorProfileScreen = () => {
  const { id } = useLocalSearchParams();
  const { showErrorToast } = useToast();
  const tabs = ["About", "Review", "Services"];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [descriptionInputValue, setDescriptionInputValue] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [timeAvailability, setTimeAvailability] =
    useState<IAppointmentSlotEntry | null>(null);
  const [descriptionErrMsg, setDescriptionErrMsg] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { scrollRef, scrollToPosition } = useAutoScroll();
  // const [showReviewModal, setShowReviewModal] = React.useState(false);
  // const [reviewRating, setReviewRating] = React.useState<IReviewRating>(0);
  const form = useForm<IReviewFormValues>();

  const { user } = useUser();

  const [doctor, reviews] = useQueries({
    queries: [
      {
        queryKey: ["doctor" + id, id],
        queryFn: () => fetchDoctorById(id as string),
        enabled: !!id,
      },
      {
        queryKey: ["reviews", id],
        queryFn: () => fetchReviewsForDoctor(id as string),
        enabled: !!id,
      },
    ],
  });

  const mutation = useMutation({
    mutationFn: bookAppointment,
    onSuccess: async (appointmentData) => {
      setTimeAvailability(null);
      setSelectedDate(null);
      setDescriptionInputValue("");

      router.navigate({
        pathname: ApplicationRoutes.DOCTORS.PRE_APPOINTMENT,
        params: { id: appointmentData?.id as string },
      });
    },
    onError: (error) => {
      showErrorToast(
        "Error!",
        extractServerErrorMessage(error) ||
          "Oops! An error occurred on booking appointment"
      );
    },
  });

  const onRefresh = () => {
    setIsRefreshing(true);
    try {
      doctor.refetch();
      reviews.refetch();
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const isNotFound = () => {
    const data = doctor?.data as unknown;
    if (data && typeof data === "string") {
      return data?.toLowerCase().includes("not found");
    }
    return false;
  };

  const {
    reviewRating,
    setReviewRating,
    showReviewModal,
    setShowReviewModal,
    onSubmitReview,
    reviewMutation,
    resetForm,
  } = useReview({
    itemId: doctor?.data?.id as string,
    refetchReviews: reviews?.refetch,
  });

  const getActiveTabData = () => {
    switch (activeTab) {
      case TABS.ABOUT:
        if (doctor?.data) {
          return (
            <AboutDoctor
              doctor={doctor?.data}
              inputValue={descriptionInputValue}
              onInputChange={(text) => setDescriptionInputValue(text)}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              setTimeAvailability={setTimeAvailability}
              errorMessage={descriptionErrMsg}
            />
          );
        }
        break;
      case TABS.REVIEW:
        return (
          <View style={styles.reviews}>
            {reviews?.isPending && (
              <FullScreenLoader hideLoadingText heading="" size="small" />
            )}

            {reviews?.data &&
              reviews?.data?.length > 0 &&
              reviews.data.map((review, index) => (
                <DoctorsReviews
                  key={index}
                  text={review.comment}
                  author={review.reviewer?.firstName || "Anonymous"}
                  rating={review.rating}
                  duration={review.createdAt}
                  wrapperStyle={{ marginBottom: 20 }}
                />
              ))}

            {reviews?.data && reviews?.data?.length === 0 && (
              <EmptyFallback title="No reviews yet" message=" " />
            )}

            <Button
              text="Write a Review"
              extraStyles={{ marginTop: 20 }}
              onPress={() => setShowReviewModal(true)}
            />
            <ReviewModal
              isOpen={showReviewModal}
              setIsOpen={setShowReviewModal}
              rating={reviewRating}
              setRating={setReviewRating}
              type={"patient_to_doctor"}
              loading={reviewMutation.isPending}
              showStars
              formControl={form}
              resetForm={resetForm}
              onSubmit={(data, form) => {
                onSubmitReview(data.review);
              }}
            />
          </View>
        );
      case TABS.SERVICES:
        return (
          <View style={styles.services}>
            {doctor?.isPending && (
              <FullScreenLoader hideLoadingText heading="" size="small" />
            )}
            {doctor?.isError && (
              <ErrorFallback
                message={doctor?.error?.message || "Error fetching services"}
              />
            )}

            {doctor?.data &&
            doctor?.data?.doctorDetails?.specializations?.length > 0 ? (
              <>
                <ThemedText
                  style={{ fontFamily: "Roboto_700Bold", marginTop: -20 }}
                >
                  Specializations
                </ThemedText>
                <ThemedView style={{ flexDirection: "row", flexWrap: "wrap" }}>
                  {doctor.data?.doctorDetails?.specializations.map(
                    (service, index) => (
                      <DoctorServices
                        key={index}
                        service={service.name}
                        wrapperStyle={{ marginBottom: 20 }}
                      />
                    )
                  )}
                </ThemedView>
              </>
            ) : null}

            {doctor?.data &&
            doctor?.data?.doctorDetails?.services?.length > 0 ? (
              <>
                <ThemedText
                  style={{ fontFamily: "Roboto_700Bold", marginTop: -20 }}
                >
                  Services
                </ThemedText>
                {doctor.data?.doctorDetails?.services.map((service, index) => (
                  <DoctorServices
                    key={index}
                    service={service.name}
                    wrapperStyle={{ marginBottom: 20 }}
                  />
                ))}
              </>
            ) : (
              <EmptyFallback message="No services Available" />
            )}
          </View>
        );
    }
  };

  React.useEffect(() => {
    if (descriptionInputValue && descriptionErrMsg) {
      setDescriptionErrMsg("");
    }
  }, [descriptionInputValue]);

  const onBookAppointment = () => {
    if (!selectedDate) {
      showErrorToast("Error", "Please select an appointment date");
      return;
    }

    if (!timeAvailability) {
      showErrorToast("error", "Please select an appointment time");
      return;
    }

    if (!descriptionInputValue) {
      setDescriptionErrMsg("Please enter reason for seeing the doctor");
      return;
    }

    const payload: IBookAppointmentPayload = {
      selectedTime: timeAvailability.time24,
      notes: descriptionInputValue,
      timeAvailabilityId: timeAvailability.id,
    };

    mutation.mutate(payload);
  };

  const noPatients = doctor?.data?.doctorDetails?.stats?.patients || 0;
  const noRating = doctor?.data?.doctorDetails?.stats?.rating || 0;
  const yearsOfExperience = doctor?.data?.doctorDetails?.yearsOfExperience || 0;

  return (
    <CustomSafeArea removeTopSpacing>
      {isNotFound() && (
        <ErrorFallback message="We could not find the doctor you are looking for" />
      )}

      {doctor?.isPending && (
        <FullScreenLoader hideLoadingText size="small" heading="" />
      )}

      {doctor?.data && typeof doctor?.data !== "string" && (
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
            <DoctorsCardHorizontal
              imageUri={doctor?.data?.doctorDetails?.avatarUrl || ""}
              firstName={doctor?.data?.firstName || "N/A"}
              lastName={doctor?.data?.lastName}
              specialization={
                extractAndJoinValuesByKey(
                  doctor?.data?.doctorDetails?.specializations?.slice(0, 3),
                  "name"
                ) || "Doctor"
              }
              starRating={doctor?.data?.doctorDetails?.rating || 0}
              distance={calculateDistance(user as IUser, doctor?.data)}
              wrapperViewStyle={{ marginBottom: 20 }}
            />
            <View style={styles.rateCards}>
              <RateCard
                title={
                  +(yearsOfExperience || 0) > 15
                    ? yearsOfExperience + " Years+"
                    : yearsOfExperience + " Years"
                }
                subTitle="In Service"
                variant="green"
                wrapperStyle={styles.rateCard}
              />
              <RateCard
                title={+(noPatients || 0) > 100 ? noPatients : noRating + "+"}
                subTitle="Patients"
                variant="lightGreen"
                wrapperStyle={styles.rateCard}
              />
              <RateCard
                title={+(noRating || 0) > 100 ? noRating : noRating + "+"}
                subTitle="Reviews"
                variant="blue"
                wrapperStyle={styles.rateCard}
              />
            </View>

            <TopNavigation
              tabs={tabs}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              BottomComponent={({ activeTab }) => {
                return activeTab === TABS.ABOUT && selectedDate ? (
                  <Button
                    text={`Book Appointment`}
                    extraStyles={styles.button}
                    onPress={onBookAppointment}
                    loading={mutation.isPending}
                  />
                ) : null;
              }}
            >
              {getActiveTabData()}
            </TopNavigation>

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
  rateCards: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    marginBottom: 28,
    maxWidth: "100%",
  },
  rateCard: {
    width: "32%",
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
