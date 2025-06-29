import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

const LabBagIcon = (props?: SvgProps) => {
  return (
    <Svg
      width="20"
      height="22"
      viewBox="0 0 20 22"
      fill="none"
    >
      <Path
        d="M6.00003 7V3.5C6.00003 2 7.00003 1 8.50003 1H11.5C13 1 14 2 14 3.5V7M18.41 16.03H6.00003M6.40002 5.5H13.6C17 5.5 17.34 7.09 17.57 9.03L18.47 16.53C18.76 18.99 18 21 14.5 21H5.51003C2.00003 21 1.24002 18.99 1.54002 16.53L2.44003 9.03C2.66003 7.09 3.00002 5.5 6.40002 5.5Z"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default LabBagIcon;
