import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

const LabIcon2 = (props?: SvgProps) => {
  return (
    <Svg width="39" height="40" viewBox="0 0 39 40" fill="none" {...props}>
      <Path
        d="M37.0722 31.425L24.5627 10.8375V2.5H25.8283C26.5244 2.5 27.094 1.9375 27.094 1.25C27.094 0.5625 26.5244 0 25.8283 0H13.1721C12.476 0 11.9065 0.5625 11.9065 1.25C11.9065 1.9375 12.476 2.5 13.1721 2.5H14.4377V10.8375L1.92828 31.425C-0.937097 36.14 1.27522 40 6.84397 40H32.1565C37.7252 40 39.9375 36.1425 37.0722 31.425ZM8.7829 25L16.969 11.525V2.5H22.0315V11.525L30.2175 25H8.7829Z"
        fill={Colors.OTHERS.KYOTO_HOUSE}
      />
    </Svg>
  );
};

export default LabIcon2;
