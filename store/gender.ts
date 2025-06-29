export const genderQuestions = () => {
  return {
    label: "Gender",
    name: "gender",
    placeholder: "Select closest gender",
    showIcon: "accessibility",
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
      { label: "Prefer not to say", value: "prefer-not-to-say" },
      { label: "Other", value: "other" },
      { label: "Not specified", value: "unknown" },
    ],
  };
};
