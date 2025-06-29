import { Colors } from "@/constants/Colors";
import type { Theme } from "@react-navigation/native/src/types";

export const theme: Theme & {
  colors: Theme["colors"] & typeof Colors.OTHERS;
} = {
  // @ts-ignore
  colors: Colors.OTHERS,
  light: Colors.light,
  dark: false,
};

export default theme.colors;
