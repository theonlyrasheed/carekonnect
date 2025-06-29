import React from "react";
import useToast from "./useToast";
import { IReviewFormValues, IReviewRating } from "@/interfaces/review";
import { useMutation } from "@tanstack/react-query";
import { createReview } from "@/services/reviews.service";
import { extractServerErrorMessage } from "@/utils/general";
import { useForm } from "react-hook-form";

interface Props {
  itemId: string;
  refetchReviews?: () => void;
}
export default function useReview({ itemId, refetchReviews }: Props) {
  const [reviewRating, setReviewRating] = React.useState<IReviewRating | null>(
    0
  );
  const [showReviewModal, setShowReviewModal] = React.useState(false);
  const form = useForm<IReviewFormValues>();
  const [resetForm, setResetForm] = React.useState(false);

  const { showErrorToast, showSuccessToast } = useToast();

  const handleResetForm = React.useCallback(() => {
    form.reset({
      review: "",
      review_category: "",
      review_tags: [],
    });
    
    setReviewRating(0);
    setShowReviewModal(false);
    
    setResetForm(true);
    setTimeout(() => {
      setResetForm(false);
    }, 100);
  }, [form]);

  const onSubmitReview = (comment: string) => {
    if (!comment || comment.trim() === "") {
      showErrorToast("Error", "Please enter a review comment");
      return;
    }
    reviewMutation.mutate({
      comment: comment,
      rating: (reviewRating || 0) + 1,
      userId: itemId,
    });
  };

  const reviewMutation = useMutation({
    mutationFn: (payload: {
      comment: string;
      rating: number;
      userId: string;
    }) => createReview(payload),
    onSuccess: () => {
      refetchReviews?.();
      showSuccessToast(
        "Success",
        "Your review has been submitted successfully"
      );
      handleResetForm();
    },
    onError: (error) => {
      console.error("Error submitting review:", error);
      showErrorToast(
        "Error!",
        extractServerErrorMessage(error) ||
          "Oops! An error occurred while submitting your review"
      );
    },
  });

  return {
    reviewRating,
    setReviewRating,
    showReviewModal,
    setShowReviewModal,
    onSubmitReview,
    reviewMutation,
    resetForm,
    handleResetForm,
  };
}
