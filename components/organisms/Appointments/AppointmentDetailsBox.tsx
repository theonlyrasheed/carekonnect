import React from "react";
import { appointmentDetails } from "@/store/screens/appointments/appointment-details";
import DetailsLayout from "@/components/global/DetailsLayout";
import { objectToArray } from "@/utils/objectToArray";
import { formatCurrency } from "@/utils/currency";
import { TextStyle } from "react-native";

const ignoreList = [
  "id",
  "bookedBy",
  "bookedById",
  "createdAt",
  "timeAvailabilityId",
  "userId",
  "doctorDetailId",
  "fee",
  "appointmentDate",
  "appointmentStartAt",
  "appointmentEndAt",
  "startTime",
  "endTime",
  "appointmentEndAt",
  "createdAt",
  "updatedAt",
  "deletedAt",
  "createdByAdmin",
  "meta",
  "userRef",
  "address",
  "doctorDetailId",
  "doctorDetailsId",
  "notes",
  "isRecurring",
  "isAvaialable",
];

interface AppointmentDetailsBoxProps {
  textRightStyles?: TextStyle;
  textLeftStyles?: TextStyle;
  [key:string]: any
}
const AppointmentDetailsBox = (props: AppointmentDetailsBoxProps) => {
  const data = { ...(props?.data || {}) };
  if(data.fee !== undefined){
    data.appointmentFee = formatCurrency(data.fee);
  }
  
  return <DetailsLayout textRightStyles={props.textRightStyles}
  textLeftStyles={props.textLeftStyles} showKeys={props.showKeys} items={objectToArray(data, [...ignoreList, ...(props.ignoreList || [])])} />;
};

export default AppointmentDetailsBox;
