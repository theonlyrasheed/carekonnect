import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import TopNavigation from "@/components/navigation/TopNavTabs";
import AboutHospital from "@/components/molecules/Hospital/AboutHospital";
import DoctorsReviews from "@/components/molecules/Doctors/Review";
import HospitalServices from "@/components/molecules/Hospital/HospitalServices";
import { IHospitalProfile } from "@/interfaces/hospital";
import { IUserReview } from "@/interfaces/general";
import EmptyFallback from "@/components/global/EmptyFallback";
import useToast from "@/hooks/useToast";
import ReviewModal from "../Appointments/ReviewModal";
import Button from "@/components/global/Button";
import { IReviewFormValues, IReviewRating } from "@/interfaces/review";
import { useForm } from "react-hook-form";
import useReview from "@/hooks/useReview";
import { timeAgo } from "@/utils/date";

enum TABS {
  ABOUT = "About",
  REVIEW = "Review",
  SERVICES = "Services",
}

interface Props {
  hospital: IHospitalProfile;
  reviews: IUserReview[];
  refetchReviews?: () => void;
}

const HospitalProfileTabs = ({ hospital, reviews, refetchReviews }: Props) => {
  const tabs = ["About", "Review", "Services"];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const form = useForm<IReviewFormValues>();
  const {
    reviewRating,
    setReviewRating,
    showReviewModal,
    setShowReviewModal,
    onSubmitReview,
    reviewMutation,
    resetForm,
  } = useReview({ itemId: hospital?.userId, refetchReviews });

  const getActiveTabData = () => {
    switch (activeTab) {
      case TABS.ABOUT:
        return (
          <AboutHospital
            description={hospital?.bio}
            departments={hospital?.departments}
            doctors={hospital?.doctors}
          />
        );

      case TABS.REVIEW:
        return (
          <View style={styles.reviews}>
            {reviews?.length == 0 && (
              <EmptyFallback title="This hospital has no reviews at the moment." />
            )}
            {reviews?.length > 0 &&
              reviews.map((review, index) => (
                <DoctorsReviews
                  key={index}
                  text={review.comment}
                  author={`${review.reviewer?.firstName} ${review.reviewer?.lastName?.charAt(0)}.`}
                  rating={review.rating}
                  duration={timeAgo(review?.createdAt || "")}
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
                onSubmitReview(data.review);
              }}
            />
          </View>
        );

      case TABS.SERVICES:
        return <HospitalServices hospital={hospital} />;

      default:
        return (
          <AboutHospital
            description={hospital?.bio}
            departments={hospital?.departments}
            doctors={hospital?.doctors}
          />
        );
    }
  };

  return (
    <TopNavigation
      tabs={tabs}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {getActiveTabData()}
    </TopNavigation>
  );
};

export default HospitalProfileTabs;

const styles = StyleSheet.create({
  reviews: {
    marginVertical: 20,
  },
});
