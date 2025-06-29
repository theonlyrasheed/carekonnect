import React from "react";
import Svg, {
  Defs,
  Path,
  RadialGradient,
  Stop,
  SvgProps,
} from "react-native-svg";

const SpinnerIcon = (props: SvgProps) => {
  return (
    <Svg
      width="256"
      height="256"
      viewBox="0 0 256 256"
      fill="none"
    >
      <Path
        d="M-1.11901e-05 128C-1.73702e-05 57.3076 57.3075 1.73702e-05 128 1.11901e-05C198.692 5.00999e-06 256 57.3076 256 128C256 198.692 198.692 256 128 256C57.3076 256 -5.00999e-06 198.692 -1.11901e-05 128ZM226.56 128C226.56 73.5668 182.433 29.44 128 29.44C73.5668 29.44 29.44 73.5668 29.44 128C29.44 182.433 73.5668 226.56 128 226.56C182.433 226.56 226.56 182.433 226.56 128Z"
        fill="url(#paint0_angular_3067_25610)"
      />
      <Defs>
        <RadialGradient
          id="paint0_angular_3067_25610"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(128 128) rotate(-90) scale(128)"
        >
          <Stop offset="1" stopColor="#68B645" />
          <Stop offset="1" stopColor="#F5F5F5" />
        </RadialGradient>
      </Defs>
    </Svg>
  );
};

export default SpinnerIcon;
