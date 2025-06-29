import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import {
  Href,
  router,
  useLocalSearchParams,
  useNavigation,
  useRouter,
} from "expo-router";
import TopNavigation from "@/components/navigation/TopNavTabs";
import RateCard from "@/components/molecules/Doctors/RateCard";
import LabCardHorizontal from "@/components/organisms/Labs/LabCardHorizontal";
import SearchInput from "@/components/global/Inputs/SearchInput";
import LabTest from "@/components/organisms/Labs/LabTest";
import useToast from "@/hooks/useToast";
import { doctorServices } from "@/store/screens/home/doctors";
import DoctorServices from "@/components/molecules/Doctors/Services";
import { labReviews, labTests, openingHours } from "@/store/screens/labs/mock";
import DoctorsReviews from "@/components/molecules/Doctors/Review";
import ApplicationRoutes from "@/config/routes";
import { useQuery } from "@tanstack/react-query";
import {
  fetchLaboratoryById,
  fetchLaboratoryTestsById,
} from "@/services/laboratories.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import { timeAgo, yearsAgo } from "@/utils/date";
import { formatFee } from "@/utils/currency";
import type {
  ILabReview,
  ILabService,
  ILabWorkingHours,
} from "@/interfaces/laboratory";
import { fetchReviews } from "@/services/reviews.service";
import { IUserReview } from "@/interfaces/general";
import useReview from "@/hooks/useReview";
import ReviewModal from "@/components/organisms/Appointments/ReviewModal";
import { useForm } from "react-hook-form";
import { IReviewFormValues } from "@/interfaces/review";
import Button from "@/components/global/Button";

enum TABS {
  OPENING_HOURS = "Opening Hours",
  SPECIALIZATIONS = "Specialization",
  REVIEW = "Review",
}

const LabDetailsScreen = () => {
  const { id } = useLocalSearchParams();
  const form = useForm<IReviewFormValues>();

  const result = useQuery({
    queryKey: ["laboratory", id],
    queryFn: () => fetchLaboratoryById(id as string),
    enabled: !!id,
  });

  const testsResult = useQuery({
    queryKey: ["laboratory-tests", id],
    queryFn: () => fetchLaboratoryTestsById(id as string),
    enabled: !!id,
  });

  const reviewsResult = useQuery({
    queryKey: ["laboratory-reviews", id],
    queryFn: () => fetchReviews(result?.data?.userId as string),
    enabled: !!result?.data?.userId,
  });

  // if(!result?.isError && !result?.isFetching) {
  //   console.log("result: ", result?.data)
  // }

  // if (!reviewsResult?.isError && !reviewsResult?.isFetching) {
  //   console.log("result: ", reviewsResult?.data);
  // }

  const {
    reviewRating,
    setReviewRating,
    showReviewModal,
    setShowReviewModal,
    onSubmitReview,
    reviewMutation,
    resetForm,
  } = useReview({
    itemId: result?.data?.userId,
    refetchReviews: reviewsResult?.refetch,
  });

  const tabs = ["Opening Hours", "Specialization", "Review"];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const navigation = useNavigation();
  const [addToCartStates, setAddToCartStates] = useState<boolean[]>(
    [].map(() => false)
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: result?.data?.name || "Lab Details" });
  }, [id, result?.data?.name]);

  const getActiveTabData = () => {
    switch (activeTab) {
      case TABS.OPENING_HOURS:
        return (
          <View style={styles.openingHoursContainer}>
            {result?.data?.openingHours &&
              Object.entries(result.data.openingHours).map(
                ([day, hours], index) => {
                  const typedHours = hours as ILabWorkingHours;
                  let openHours;
                  if (!typedHours?.start) {
                    openHours = "Closed";
                  } else {
                    openHours = `${typedHours.start} - ${typedHours.end}`;
                  }
                  return (
                    <View key={index} style={styles.openingHoursItem}>
                      <Text style={styles.openingHoursDay}>{day}</Text>
                      <Text style={styles.openingHoursTime}>{openHours}</Text>
                    </View>
                  );
                }
              )}
          </View>
        );
      case TABS.SPECIALIZATIONS:
        return (
          <View style={styles.specializationsContainer}>
            {(result.data?.laboratoryServices as ILabService[])?.map(
              (item: ILabService, index: number) => (
                <DoctorServices
                  key={index}
                  service={item.service.description}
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
            {reviewsResult?.data?.map((review: IUserReview, index: number) => {
              return (
                <View key={index}>
                  <DoctorsReviews
                    key={index}
                    text={review.comment}
                    author={`${review.reviewer?.firstName} ${review.reviewer?.lastName?.charAt(0)}.`}
                    rating={review.rating}
                    duration={timeAgo(review.createdAt)}
                    wrapperStyle={{ marginBottom: 20 }}
                  />
                </View>
              );
            })}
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
              type={"patient_to_labs"}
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
    }
  };

  // const onBookTest = (testId: string) => {
  // const newAddToCartStates = [...addToCartStates];
  // newAddToCartStates[index] = !newAddToCartStates[index];
  // setAddToCartStates(newAddToCartStates);

  // if (newAddToCartStates[index]) {
  //   showSuccessToast(`${labTests[index].name} added to cart!`);
  // } else {
  //   showSuccessToast(`${labTests[index].name} removed from cart!`);
  // }
  // };

  const goToBookingPage = (testId: string, homeCollection?: boolean) => {
    const url = homeCollection
      ? ApplicationRoutes.LAB_TESTS.BOOK_TEST_HOME_COLLECTION_OPTION
      : ApplicationRoutes.LAB_TESTS.BOOK_TEST;
    router.push(url?.replace("[id]", testId) as Href);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        {result?.isPending && (
          <FullScreenLoader heading="" hideLoadingText size="small" />
        )}
        {result.isError && <ErrorFallback message={result?.error?.message} />}

        {result?.data && (
          <>
            <LabCardHorizontal
              labAddress={result?.data?.address || "No address available"}
              labName={result?.data?.name || "No name available"}
              imageUri={result?.data?.avatarUrl || ""}
              phoneNumber={
                result?.data?.phoneNumbers[0] || "No phone number available"
              }
              email={result?.data?.emails[0] || "No email available"}
              wrapperViewStyle={styles.labCardWrapper}
            />
            <View style={styles.rateCardsContainer}>
              <RateCard
                title={`${yearsAgo(result?.data?.foundedAt)} Years+`}
                subTitle="In Service"
                variant="green"
                wrapperStyle={styles.rateCard}
              />
              <RateCard
                title={result?.data?.totalPatients}
                subTitle="Patients"
                variant="lightGreen"
                wrapperStyle={styles.rateCard}
              />
              <RateCard
                title={result?.data?.totalReviews}
                subTitle="Reviews"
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
                  marginVertical: 20,
                }}
              />
              {getActiveTabData()}

              <SearchInput
                placeholder="Search for tests"
                wrapperStyle={styles.searchInputWrapper}
              />

              <View>
                {!testsResult.isFetching &&
                  !testsResult.isError &&
                  testsResult?.data?.data?.length == 0 && (
                    <ErrorFallback
                      title="No tests available"
                      message="There are currently no tests available for this laboratory"
                    />
                  )}
                {testsResult?.data?.data?.map((item: any, index: number) => {
                  return (
                    <LabTest
                      key={index}
                      title={item.name}
                      description={item.description}
                      price={formatFee(item.price)}
                      wrapperStyle={styles.labTestWrapper}
                      onBookTest={() =>
                        goToBookingPage(item?.id, item?.homeCollectionFee)
                      }
                      isAddedToCart={addToCartStates[index]}
                      onPress={() =>
                        goToBookingPage(item?.id, item?.homeCollectionFee)
                      }
                    />
                  );
                })}
              </View>
            </TopNavigation>
            <View style={styles.bottomSpacer} />
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    padding: 20,
  },
  labCardWrapper: {
    marginBottom: 20,
  },
  rateCardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    marginBottom: 28,
    maxWidth: "100%",
  },
  rateCard: {
    width: "32%",
  },
  openingHoursContainer: {
    marginBottom: 20,
  },
  openingHoursItem: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 10,
  },
  openingHoursDay: {
    fontSize: 14,
    flexBasis: "30%",
    textTransform: "capitalize",
  },
  openingHoursTime: {
    flexBasis: "70%",
    textTransform: "capitalize",
  },
  specializationsContainer: {
    marginBottom: 40,
  },
  reviewsContainer: {
    marginBottom: 20,
  },
  searchInputWrapper: {
    marginBottom: 20,
  },
  labTestWrapper: {
    marginBottom: 20,
  },
  bottomSpacer: {
    marginBottom: 100,
  },
});

export default LabDetailsScreen;
