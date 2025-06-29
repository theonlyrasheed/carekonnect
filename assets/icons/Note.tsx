import React from "react";
import Svg, { Path } from "react-native-svg";

const NoteIcon = () => {
  return (
    <Svg width="18" height="22" viewBox="0 0 18 22" fill="none">
      <Path
        d="M5 3.25C2.79 3.25 1 4 1 7.25V17C1 20 2.79 21 5 21H13C15.21 21 17 20 17 17V7.25C17 4 15.21 3.25 13 3.25M5 3.25C5 3.87 5.24997 4.43 5.65997 4.84C6.06997 5.25 6.63 5.5 7.25 5.5H10.75C11.99 5.5 13 4.49 13 3.25M5 3.25C5 2.01 6.01 1 7.25 1H10.75C11.37 1 11.93 1.25 12.34 1.66C12.75 2.07 13 2.63 13 3.25M5 12H9M5 16H13"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default NoteIcon;
