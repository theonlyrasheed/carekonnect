import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

const CheckIcon = (props: SvgProps) => {
  return (
    <Svg width="25" height="25" viewBox="0 0 25 25" fill="none" {...props}>
      <Path
        d="M9.07801 16.3106L4.87179 12.1044L3.43945 13.5266L9.07801 19.1652L21.1823 7.06092L19.76 5.63867L9.07801 16.3106Z"
        fill="#446832"
      />
    </Svg>
  );
};

export default CheckIcon;
