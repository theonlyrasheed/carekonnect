import { IReview, IUserReview } from "@/interfaces/general";
import ApiService from "./api.service";
import { ICreateReviewPayload } from "@/interfaces/review";

export const fetchReviewsForDoctor = (
  doctorId: string
): Promise<IReview[] | null> => {
  try {
    return ApiService.get<IReview[]>(`/reviews/users/${doctorId}`);
  } catch (error) {
    throw error;
  }
};

export const fetchReviews = (
  organizationId: string
): Promise<IUserReview[] | null> => {
  try {
    return ApiService.get<IUserReview[]>(`/reviews/users/${organizationId}`);
  } catch (error) {
    throw error;
  }
};


export const createReview = (
  payload: ICreateReviewPayload,
): Promise<IReview | null> => {
  try {
    return ApiService.post<IReview>(`/reviews`, payload);
  } catch (error) {
    throw error;
  }
};
