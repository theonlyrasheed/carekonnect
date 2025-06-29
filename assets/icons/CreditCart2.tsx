import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

interface Props extends SvgProps {
  pathFill?: string;
}
const CreditCard2Icon = ({ pathFill, ...props }: Props) => {
  return (
    <Svg width="34" height="28" viewBox="0 0 34 28" fill="none">
        <Path d="M30.332 0.666504H3.66536C1.81536 0.666504 0.348698 2.14984 0.348698 3.99984L0.332031 23.9998C0.332031 25.8498 1.81536 27.3332 3.66536 27.3332H30.332C32.182 27.3332 33.6654 25.8498 33.6654 23.9998V3.99984C33.6654 2.14984 32.182 0.666504 30.332 0.666504ZM28.6654 23.9998H5.33203C4.41536 23.9998 3.66536 23.2498 3.66536 22.3332V13.9998H30.332V22.3332C30.332 23.2498 29.582 23.9998 28.6654 23.9998ZM30.332 7.33317H3.66536V3.99984H30.332V7.33317Z" fill="#C4EFAC"/>
    </Svg>
  );
};

export default CreditCard2Icon;
