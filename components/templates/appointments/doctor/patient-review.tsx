import { Colors } from "@/constants/Colors";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import ReviewModal from "@/components/organisms/Appointments/ReviewModal";
import useReview from "@/hooks/useReview";
import { useForm } from "react-hook-form";
import { IReviewFormValues } from "@/interfaces/review";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

interface Props {
  userId: string;
}

const PatientReview = ({ userId }: Props) => {
  const form = useForm<IReviewFormValues>();
  const {
    reviewRating,
    setReviewRating,
    showReviewModal,
    setShowReviewModal,
    onSubmitReview,
    reviewMutation,
    resetForm,
  } = useReview({ itemId: userId });

  return (
    <>
      <TouchableOpacity onPress={() => setShowReviewModal(true)}>
        <Text style={styles.reviewButton}>Leave a Review</Text>
      </TouchableOpacity>

      <ReviewModal
        isOpen={showReviewModal}
        setIsOpen={setShowReviewModal}
        rating={reviewRating}
        setRating={setReviewRating}
        type={"doctor_to_patient"}
        loading={reviewMutation.isPending}
        showStars
        formControl={form}
        resetForm={resetForm}
        onSubmit={(data) => {
          onSubmitReview(data.review);
          router.push(APP_ROUTES.SUCCESS_SCREEN.REVIEW.CREATED);
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  reviewButton: {
    color: Colors.GREEN.ELEVEN,
    marginTop: 12,
    marginBottom: 12,
    textAlign: "right",
    textDecorationStyle: "solid",
    textDecorationLine: "underline",
  },
});

export default PatientReview;
