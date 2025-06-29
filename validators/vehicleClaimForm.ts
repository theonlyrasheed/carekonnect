import * as Yup from "yup";
import {startCase} from "lodash";

export const newClaimFormStepOne = [
  {
    label: "Vehicle number",
    type: "numeric",
    name: "policy_number",
    placeholder: "",
  },
  {
    label: "Loss type",
    type: "select",
    name: "loss_type",
    placeholder: "Loss type",
    options: [
      "damage/vandalization/negligent",
      "insured/own",
      "damage and negligent ",
      "insured/negligent ",
      "third party/fire_theft",
      "total loss/fire",
      "partial loss/property ",
      "third party ",
      "damage only",
    ].map(value => ({ value, label: startCase(value)}))
  },
];
export const vehicleClaimFormStepOne = [
  {
    label: "Loss date",
    type: "date",
    name: "loss_date",
    placeholder: "",
  },
  {
    label: "Notify date",
    type: "date",
    name: "notify_date",
    placeholder: "",
  },
  // {
  //   label: "Claim type",
  //   type: "select",
  //   name: "claim_type",
  //   options: [{ label: "Insurance", value: "Insurance" }],
  //   placeholder: "",
  // },
  {
    label: "Description",
    type: "text",
    name: "description",
    placeholder: "",
    multiline: true,
    numberOfLines: 4,
  },
  {
    label: "Reference",
    type: "text",
    name: "reference",
    placeholder: "",
  },
];
