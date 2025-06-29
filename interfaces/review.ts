export interface ICreateReviewPayload {
  comment: string;
  rating: number;
  userId?: string;
  category?: string;
}

export type IReviewRating = 0 | 1 | 2 | 3 | 4;

export interface IReviewFormValues {
  review: string;
  review_category?: string;
  review_tags?: string[];
}
