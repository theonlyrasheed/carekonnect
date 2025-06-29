// @ts-ignore
import countries from "countrycitystatejson";
import * as Yup from "yup";

export const signupFormStepOne = [
  {
    label: "Type of account",
    type: "select",
    name: "account_type",
    options: [{ label: "Insurance", value: "Insurance" }],
  },
  {
    label: "Full name",
    type: "text",
    name: "full_name",
  },
  {
    label: "Gender",
    type: "select",
    name: "gender",
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
      { label: "Others", value: "others" },
    ],
  },
  {
    label: "Date of birth",
    type: "date",
    name: "date_of_birth",
  },
  {
    label: "Marital status",
    type: "select",
    name: "marital_status",
    options: ["Single", "Married", "Divorce", "Widowed", "Rather not say"].map(
      (value) => ({ label: value, value }),
    ),
  },
  {
    label: "Residential address",
    type: "text",
    name: "residential_address",
  },
];

export const signupFormStepTwo = [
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
    label: "State of origin",
    type: "select",
    name: "state_of_origin",
    options: countries
      ?.getStatesByShort?.("NG")
      ?.map((value: string) => ({ label: value, value })),
  },
  {
    label: "Nationality",
    type: "select",
    name: "nationality",
    options: countries
      ?.getCountries?.("NG")
      ?.map(({ name, phone, emoji, shortName }: any) => ({
        label: `${name} ${emoji} (+${phone})`,
        value: name,
      })),
  },
  {
    label: "Maiden name",
    type: "text",
    name: "maiden_name",
  },
  {
    label: "Resident permit no (non-Nigerian)",
    type: "",
    name: "resident_permit_no",
  },
];

export const signupFormStepThree = [
  {
    label: "Phone number",
    type: "phone",
    name: "phone_number",
  },
  {
    label: "Email",
    type: "email",
    name: "email",
  },
  {
    label: "Means of identification",
    type: "select",
    name: "means_of_identification",
    options: [{ label: "Abuja", value: "Abuja" }],
  },
  {
    label: "BVN",
    type: "text",
    name: "bvn",
  },
  {
    label: "Business location",
    type: "text",
    name: "business_location",
  },
  {
    label: "How would you like to be reached?",
    type: "select",
    name: "contact_me",
    options: [
      { label: "Yes, please", value: "yes" },
      { label: "No, I don't.", value: "no" },
      { label: "Yes, but not frequently please", value: "yes" },
    ],
  },
];

export const signupFormStepFour = [
  {
    label: "Signature",
    type: "file",
    name: "signature",
  },
  {
    label: "Signature Date",
    type: "date",
    name: "signature_date",
  },
  {
    label: "Password",
    type: "Password",
    name: "password",
  },
  {
    label: "Confirm password",
    type: "password",
    name: "confirm_password",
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
