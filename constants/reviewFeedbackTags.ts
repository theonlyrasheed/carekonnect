export type ReviewFeedbackCategory =
  | "patient_to_doctor"
  | "patient_to_labs"
  | "doctor_to_patient"
  | "general_experience";

const GENERIC_OPTION = "Other (please specify)";

export const reviewFeedbackTags: Record<
  ReviewFeedbackCategory,
  Record<number, string[]>
> = {
  patient_to_doctor: {
    1: ["Rude", "Unprepared", "Poor Internet", "Dismissive", "Late", "Unclear"],
    2: [
      "Distracted",
      "Rushed",
      "Not empathetic",
      "Poor audio",
      "Unhelpful",
      "Technical issues",
      GENERIC_OPTION,
    ],
    3: [
      "Average",
      "Could improve",
      "Neutral tone",
      "Mildly late",
      "Acceptable",
      "Mediocre",
      GENERIC_OPTION,
    ],
    4: [
      "Kind",
      "Listened well",
      "Helpful",
      "On time",
      "Clear",
      "Reassuring",
      GENERIC_OPTION,
    ],
    5: [
      "Exceptional",
      "Very attentive",
      "Great communication",
      "Punctual",
      "Empathetic",
      "Professional",
      GENERIC_OPTION,
    ],
  },
  patient_to_labs: {
    1: [
      "Lost sample",
      "Delayed result",
      "Rude staff",
      "Unhygienic",
      "Wrong info",
      "Disorganized",
      GENERIC_OPTION,
    ],
    2: [
      "Late response",
      "Missing report",
      "Unprofessional",
      "Slow service",
      "No updates",
      "Unclear instructions",
      GENERIC_OPTION,
    ],
    3: [
      "Average speed",
      "Clean enough",
      "Neutral service",
      "Basic help",
      "Uninspiring",
      "So-so experience",
      GENERIC_OPTION,
    ],
    4: [
      "Timely",
      "Clean",
      "Friendly staff",
      "Accurate",
      "Helpful",
      "Responsive",
    ],
    5: [
      "Fast",
      "Very clean",
      "Excellent service",
      "Well-organized",
      "Kind staff",
      "Reliable",
      GENERIC_OPTION,
    ],
  },
  doctor_to_patient: {
    1: [
      "Didn’t follow instructions",
      "Late to session",
      "Rude",
      "Poor audio",
      "Uncooperative",
      "Unclear",
      GENERIC_OPTION,
    ],
    2: [
      "Seemed distracted",
      "Minimal communication",
      "Technical issues",
      "Late",
      "Impatient",
      "Not engaged",
      GENERIC_OPTION,
    ],
    3: [
      "Responsive",
      "Cooperative",
      "On time",
      "Average clarity",
      "Okay experience",
      "Acceptable",
      GENERIC_OPTION,
    ],
    4: [
      "Good listener",
      "Polite",
      "Followed instructions",
      "Clear audio",
      "On time",
      "Engaged",
      GENERIC_OPTION,
    ],
    5: [
      "Excellent attitude",
      "Very engaged",
      "Followed through",
      "Punctual",
      "Clear communication",
      "Respectful",
      GENERIC_OPTION,
    ],
  },
  general_experience: {
    1: [
      "Frustrating",
      "Unclear UI",
      "Long wait",
      "Disconnected",
      "Unhelpful",
      "Confusing process",
      GENERIC_OPTION,
    ],
    2: [
      "Some delays",
      "UI bugs",
      "Not intuitive",
      "Needs support",
      "Laggy",
      "Average support",
      GENERIC_OPTION,
    ],
    3: [
      "Okay experience",
      "Could improve",
      "Neutral",
      "Standard",
      "Nothing special",
      "Mediocre",
      GENERIC_OPTION,
    ],
    4: [
      "Good service",
      "Easy to use",
      "Responsive",
      "Informative",
      "Pleasant",
      "Decent design",
      GENERIC_OPTION,
    ],
    5: [
      "Great experience",
      "Fast",
      "Smooth",
      "User-friendly",
      "Helpful",
      "Professional",
      GENERIC_OPTION,
    ],
  },
};

export const getReviewFeedbackCategory = (category: ReviewFeedbackCategory) => {
  return reviewFeedbackTags[category] || reviewFeedbackTags.general_experience;
};
