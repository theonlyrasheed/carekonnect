import { genderQuestions } from "../gender";

const signUpQuestions = () => {
  return [
    {
      key: "firstName",
      type: "text",
      label: "First name",
      placeholder: "Enter your first name here",
      keyboardType: "default",
      showIcon: "user",
    },
    {
      key: "lastName",
      type: "text",
      label: "Last name",
      placeholder: "Enter your last name here",
      keyboardType: "default",
      showIcon: "user",
    },
    {
      key: "email",
      type: "email",
      label: "Email",
      placeholder: "Enter your email here",
      keyboardType: "email-address",
      showIcon: "email",
    },
    {
      key: "dob",
      type: "date",
      label: "Date of birth",
      placeholder: "Enter your date of birth here",
      showIcon: "calendar",
    },
    {
      type: "select",
      secure: true,
      label: genderQuestions().label,
      key: genderQuestions().name,
      placeholder: genderQuestions().placeholder,
      options: genderQuestions().options,
      showIcon: genderQuestions().showIcon,
    },
    {
      key: "password",
      type: "password",
      label: "Password",
      placeholder: "Enter your password here",
      secure: true,
      showIcon: "password",
    },
  ];
};

export default signUpQuestions;
