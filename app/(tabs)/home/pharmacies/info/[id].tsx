import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import { Href, router, useLocalSearchParams } from "expo-router";
import TopNavigation from "@/components/navigation/TopNavTabs";
import RateCard from "@/components/molecules/Doctors/RateCard";
import LabCardHorizontal from "@/components/organisms/Labs/LabCardHorizontal";
import SearchInput from "@/components/global/Inputs/SearchInput";
import useToast from "@/hooks/useToast";
import DoctorServices from "@/components/molecules/Doctors/Services";
import { labReviews, labTests, openingHours } from "@/store/screens/labs/mock";
import DoctorsReviews from "@/components/molecules/Doctors/Review";
import ApplicationRoutes from "@/config/routes";
import { pharmacyServices } from "@/store/screens/pharmacies/mock";
import { Colors } from "@/constants/Colors";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { useQuery } from "@tanstack/react-query";
import { fetchPharmacyById } from "@/services/pharmacies.service";
import { yearsAgo } from "@/utils/date";
import { fetchReviews } from "@/services/reviews.service";
import EmptyFallback from "@/components/global/EmptyFallback";
import { IUserReview } from "@/interfaces/general";
import { IPharmacySpecialization } from "@/interfaces/pharmacy";
import ReviewModal from "@/components/organisms/Appointments/ReviewModal";
import Button from "@/components/global/Button";
import useReview from "@/hooks/useReview";
import { useForm } from "react-hook-form";
import { IReviewFormValues } from "@/interfaces/review";

enum TABS {
  OVERVIEW = "Overview",
  SPECIALIZATIONS = "Specialization",
  REVIEW = "Review",
}

const PharmacyInfoScreen = () => {
  const { id } = useLocalSearchParams();
  const { showSuccessToast } = useToast();

  const pharmacy = useQuery({
    queryKey: ["pharmacy", id],
    queryFn: () => fetchPharmacyById(id as string),
    enabled: !!id,
  });

  const reviewsResult = useQuery({
    queryKey: ["pharmacy-reviews", id],
    queryFn: () => fetchReviews(pharmacy?.data?.userId as string),
    enabled: !!pharmacy?.data?.userId,
  });

  const tabs = ["Overview", "Specialization", "Review"];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [addToCartStates, setAddToCartStates] = useState<boolean[]>(
    [].map(() => false)
  );
  const form = useForm<IReviewFormValues>();

  const {
    reviewRating,
    setReviewRating,
    showReviewModal,
    setShowReviewModal,
    onSubmitReview,
    reviewMutation,
    resetForm,
  } = useReview({
    itemId: pharmacy?.data?.userId as string,
    refetchReviews: reviewsResult?.refetch,
  });


  const getActiveTabData = () => {
    switch (activeTab) {
      case TABS.OVERVIEW:
        return (
          <View style={styles.openingHoursContainer}>
            <Text>{pharmacy?.data?.bio || "No bio available"}</Text>

            <View style={{ height: 10 }} />

            <View style={styles.openingHoursContainer}>
              {pharmacy?.data?.openingHours && Object.entries(pharmacy.data.openingHours).map(
                (item, index) => {
                  let openHours;
                  if (!item[1]?.start) {
                    openHours = "Closed";
                  } else {
                    openHours = `${item[1]?.start} - ${item[1]?.end}`;
                  }
                  return (
                    <View key={index} style={styles.openingHoursItem}>
                      <Text style={styles.openingHoursDay}>{item[0]}</Text>
                      <Text style={styles.openingHoursTime}>{openHours}</Text>
                    </View>
                  );
                }
              )}
            </View>
          </View>
        );
      case TABS.SPECIALIZATIONS:
        return (
          <View style={styles.specializationsContainer}>
            {pharmacy?.data?.specialization?.length == 0 && (
              <EmptyFallback title="No specializations to show." />
            )}
            {(pharmacy?.data?.specialization as IPharmacySpecialization[])?.map(
              (item: IPharmacySpecialization, index: number) => (
                <DoctorServices
                  key={index}
                  service={item?.service?.description ?? item ?? ""}
                  wrapperStyle={{
                    marginBottom: 10,
                  }}
                />
              )
            )}
          </View>
        );
      case TABS.REVIEW:
        return (
          <View style={styles.reviewsContainer}>
            {reviewsResult?.data?.length == 0 && (
              <EmptyFallback title="This pharmacy has no reviews at the moment." />
            )}
            {(reviewsResult?.data as IUserReview[])?.length > 0 &&
              reviewsResult?.data?.map((review, index) => (
                <DoctorsReviews
                  key={index}
                  text={review.comment}
                  author={`${review.reviewer?.firstName} ${review.reviewer?.lastName?.charAt(0)}.`}
                  rating={review.rating}
                  // duration={timeAgo(review.createdAt)}
                  wrapperStyle={{ marginBottom: 20 }}
                />
              ))}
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
              type={"general_experience"}
              loading={reviewMutation.isPending}
              showStars
              formControl={form}
              resetForm={resetForm}
              onSubmit={(data, form) => {
                console.log("Review form: ", data);
                onSubmitReview(data.review);
              }}
            />
          </View>
        );
    }
  };

  const onAddToCart = (index: number) => {
    const newAddToCartStates = [...addToCartStates];
    newAddToCartStates[index] = !newAddToCartStates[index];
    setAddToCartStates(newAddToCartStates);

    if (newAddToCartStates[index]) {
      showSuccessToast(`${labTests[index].name} added to cart!`);
    } else {
      showSuccessToast(`${labTests[index].name} removed from cart!`);
    }
  };

  // const goToBookingPage = () => {
  //   router.push({
  //     pathname: ApplicationRoutes.LAB_TESTS.BOOK_TEST as Href,
  //   });
  // };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <LabCardHorizontal
          labAddress={pharmacy?.data?.address || "No address available"}
          labName={pharmacy?.data?.name as string}
          imageUri=""
          phoneNumber={
            pharmacy?.data?.contactNumber || "No phone number available"
          }
          email={pharmacy?.data?.email || "No email available"}
          wrapperViewStyle={styles.labCardWrapper}
        />
        <View style={styles.rateCardsContainer}>
          <RateCard
            title={
              pharmacy?.data?.foundedAt
                ? `${yearsAgo(pharmacy?.data?.foundedAt)} Years+`
                : "Not available"
            }
            subTitle="In Service"
            variant="green"
            wrapperStyle={styles.rateCard}
          />
          <RateCard
            title={pharmacy?.data?.totalPatients as number}
            subTitle={
              pharmacy?.data?.totalPatients == 1 ? "Patient" : "Patients"
            }
            variant="lightGreen"
            wrapperStyle={styles.rateCard}
          />
          <RateCard
            title={pharmacy?.data?.totalReviews as number}
            subTitle={pharmacy?.data?.totalReviews == 1 ? "Review" : "Reviews"}
            variant="blue"
            wrapperStyle={styles.rateCard}
          />
        </View>
        <TopNavigation
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        >
          <View
            style={{
              marginVertical: verticalScale(20),
            }}
          />
          {getActiveTabData()}
        </TopNavigation>
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    padding: scale(20),
  },
  labCardWrapper: {
    marginBottom: verticalScale(20),
  },
  rateCardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: scale(20),
    marginBottom: verticalScale(28),
    maxWidth: "100%",
  },
  rateCard: {
    width: "32%",
  },
  openingHoursContainer: {
    marginBottom: verticalScale(20),
  },
  openingHoursItem: {
    flexDirection: "row",
    gap: scale(20),
    marginBottom: verticalScale(10),
  },
  openingHoursDay: {
    fontSize: moderateScale(14),
    flexBasis: "30%",
  },
  openingHoursTime: {
    flexBasis: "70%",
  },
  specializationsContainer: {
    marginBottom: verticalScale(40),
  },
  reviewsContainer: {
    marginBottom: verticalScale(20),
  },
  searchInputWrapper: {
    marginBottom: verticalScale(20),
  },

  bottomSpacer: {
    marginBottom: verticalScale(100),
  },
  openingText: {
    color: Colors.GREEN.ELEVEN,
    fontWeight: "600",
    fontSize: moderateScale(18),
    marginTop: verticalScale(17),
    marginBottom: verticalScale(10),
  },
});

export default PharmacyInfoScreen;
