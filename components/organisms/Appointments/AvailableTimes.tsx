import { View, Text } from "react-native";
import React from "react";
import TitleText from "@/components/atoms/Doctor/TitleText";

// const availableTimes = [
//     { id: "1", time: "9:00 AM" },
//     { id: "2", time: "10:00 AM " },
//     { id: "3", time: "11:00 AM - 11:30 AM" },
//     { id: "4", time: "1:00 PM - 1:30 PM" },
//     { id: "5", time: "2:00 PM - 2:30 PM" },
// ]
interface Props {
  duration: number;
}
const DoctorAvailableTimes = (props: Props) => {
    
  return (
    <View>
      <TitleText title="Available Time " />
    </View>
  );
};

export default DoctorAvailableTimes;
