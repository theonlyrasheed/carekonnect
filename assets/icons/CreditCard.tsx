import { View, Text } from "react-native";
import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

interface Props extends SvgProps {
  pathFill?: string;
}
const CreditCardIcon = ({ pathFill, ...props }: Props) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M20 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.11 2.89 20 4 20H20C21.11 20 22 19.11 22 18V6C22 4.89 21.11 4 20 4ZM19 18H5C4.45 18 4 17.55 4 17V12H20V17C20 17.55 19.55 18 19 18ZM20 8H4V6H20V8Z"
        fill={pathFill || Colors.OTHERS.KYOTO_HOUSE}
      />
    </Svg>
  );
};

export default CreditCardIcon;
