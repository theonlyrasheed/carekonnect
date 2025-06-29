import Svg, { Path, SvgProps } from "react-native-svg";
import { Colors } from "@/constants/Colors";

export const LongArrowLeft = (props: SvgProps) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M7.825 13L13.425 18.6L12 20L4 12L12 4L13.425 5.4L7.825 11H20V13H7.825Z"
        fill={Colors.OTHERS.KYOTO_HOUSE}
      />
    </Svg>
  );
};
