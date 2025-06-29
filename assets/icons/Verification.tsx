import { View, Text } from "react-native";
import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

const VerificationIcon = (props: SvgProps) => {
  return (
    <Svg width="98" height="122" viewBox="0 0 98 122" fill="none" {...props}>
      <Path
        d="M61 22H37M97 31V91C97 115 91 121 67 121H31C7 121 1 115 1 91V31C1 7 7 1 31 1H67C91 1 97 7 97 31ZM58.3 94.3C58.3 99.4362 54.1362 103.6 49 103.6C43.8638 103.6 39.7 99.4362 39.7 94.3C39.7 89.1637 43.8638 85 49 85C54.1362 85 58.3 89.1637 58.3 94.3Z"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M29.763 52.0078H30.2297M48 52.0078H48.4667M65.7649 52.0078H66.2317M46 70.0078H23.1111C19.1838 70.0078 16 66.8241 16 62.8967V41.1189C16 37.1916 19.1838 34.0078 23.1111 34.0078H72.8889C76.8162 34.0078 80 37.1916 80 41.1189V52.0078M59.3706 66.3247L64.0041 64.008C67.3824 62.3188 71.3589 62.3188 74.7372 64.008L79.3706 66.3247C79.3706 66.3247 79.3706 73.6247 79.3706 77.4747C79.3706 81.3247 75.8117 83.9236 69.3706 87.9914C62.9295 83.9236 59.3706 80.4914 59.3706 77.4747V66.3247Z"
        stroke="black"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default VerificationIcon;
