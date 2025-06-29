// @ts-ignore
import countries from "countrycitystatejson";
import * as Yup from "yup";

export const signupFormStep = [
  {
    label: "First name",
    type: "text",
    name: "firstName",
  },
  {
    label: "Last name",
    type: "text",
    name: "lastName",
  },
  // {
  //   label: "Phone number",
  //   type: "phone",
  //   name: "phone_number",
  // },
  {
    label: "Email",
    type: "email",
    name: "email",
  },
];

export const signupFormStepTwo = [

  {
    label: "Username",
    type: "text",
    name: "username",
  },
  {
    label: "Password",
    type: "password",
    name: "password",
  },
  {
    label: "Confirm password",
    type: "password",
    name: "confirmPassword",
  },
];

export const signupFormStepOne = [
  {
    label: "First name",
    type: "text",
    name: "firstName",
  },
  {
    label: "Last name",
    type: "text",
    name: "lastName",
  },
  {
    label: "Phone number",
    type: "phone",
    name: "phone",
  },
  {
    label: "Email",
    type: "email",
    name: "email",
    disabled: true
  },
  {
    label: "Gender",
    type: "select",
    name: "gender",
    options: [
      { label: "Male", value: "male" },
        { label: "Female", value: "female" },
        { label: "Other", value: "other" },
    ]
  },
  {
    label: "Date of Birth",
    type: "date",
    name: "dateofBirth",
  },
  {
    label: "Marital Status",
    type: "select",
    name: "maritalStatus",
    options: [
      { label: "Single", value: "Single" },
        { label: "Married", value: "Married" },
      { label: "Divorced", value: "Divorced" },
        { label: "Other", value: "Other" },
    ]
  },
  {
    label: "Password",
    type: "password",
    name: "password",
  },
  // {
  //   label: "Confirm password",
  //   type: "password",
  //   name: "confirm_password",
  // },
];

export const updatePasswordFormStep = [
  {
    label: "Previous Password",
    type: "password",
    name: "oldPassword",
  },
  {
    label: "New Password",
    type: "password",
    name: "password",
  },
  {
    label: "Confirm New password",
    type: "password",
    name: "confirmPassword",
  },
];

export const contactFormStep = [
  {
    label: "Residential Address",
    type: "text",
    name: "residentialAddress",
  },
  {
    label: "State of Origin",
    type: "text",
    name: "stateoforigin",
  },
  {
    label: "Town",
    type: "text",
    name: "town",
  },
  {
    label: "City",
    type: "text",
    name: "city",
  },
  {
    label: "Country",
    type: "text",
    name: "country",
  },
  {
    label: "Business Location",
    type: "text",
    name: "businessLocation",
  },
];
export const identifyFormStep = [
  {
    label: "National Identification Number",
    type: "text",
    name: "nin",
  },
  {
    label: "Bank Verification Number",
    type: "text",
    name: "bvn",
  },

];

export const SignupSchema = (form: any[]) => {
  const initialData = {};
  const steps = form.reduce((acc, cur) => {
    // @ts-ignore
    initialData[cur.name] = "";
    const val =
      cur.type === "email"
        ? Yup.string()
            .email(`Enter a valid ${cur.label}`)
            .required(`Please enter ${cur.label}`)
        : Yup.string().required(`Please enter ${cur.label}`);
    return { ...acc, [cur.name]: val };
  }, {});
  return {
    schema: Yup.object().shape({
      ...steps,
    }),
    initialData,
  };
};
