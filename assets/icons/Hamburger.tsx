import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

const HamburgerIcon = (props: SvgProps) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z"
        fill={Colors.OTHERS.KYOTO_HOUSE}
      />
    </Svg>
  );
};

export default HamburgerIcon;
