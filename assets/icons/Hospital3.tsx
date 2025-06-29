import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

const HospitalIcon3 = (props?: SvgProps) => {
  return (
    <Svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
    >
      <Path
        d="M1 21H21M11 5V10M8.5 7.5H13.5M16 1H6C3 1 2 2.79 2 5V21H20V5C20 2.79 19 1 16 1ZM13.06 14H8.92999C8.41999 14 7.99001 14.42 7.99001 14.94V21H13.99V14.94C14 14.42 13.58 14 13.06 14Z"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default HospitalIcon3;
