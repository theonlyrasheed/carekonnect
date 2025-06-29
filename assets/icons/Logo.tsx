import React from "react";
import { Image, ImageStyle } from "react-native";
import Svg, { Path } from "react-native-svg";
interface LogoProps {
  white?: boolean;
  text?: boolean;
  style?: ImageStyle;
}
const Logo: React.FC<LogoProps> = (props) => {
  if (props.text) {
    return (
      <Image
        source={require("@/assets/images/logo/logo-white.png")}
        style={[{ width: 224, height: 41 }, props.style]}
      />
    );
  }
  if (props.white) {
    return (
      <Image
        source={require("@/assets/images/icon.png")}
        style={[{ width: 224, height: 41 }, props.style]}
      />
    );
  }
  return (
    <Image
      source={require("@/assets/images/icon.png")}
      style={[{ width: 224, height: 41 }, props.style]}
    />
  );
};

export default Logo;
