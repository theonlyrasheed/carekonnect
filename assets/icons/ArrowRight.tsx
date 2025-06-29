import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

const ArrowRightIcon = (props: SvgProps) => {
  return (
    <Svg width="10" height="10" viewBox="0 0 10 10" fill="none" {...props}>
      <Path
        d="M3.53906 2.08464L6.45573 5.0013L3.53906 7.91797"
        stroke={Colors.OTHERS.KYOTO_HOUSE}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      />
    </Svg>
  );
};

export default ArrowRightIcon;
