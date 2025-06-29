import { Dimensions } from "react-native";

export function truncateString(str: string, maxLength: number, suffix = "...") {
  if (str.length > maxLength) {
    return str.slice(0, maxLength) + suffix;
  }
  return str;
}

export const selectByScreen = <T>(large: T, small: T): T => {
  const { width } = Dimensions.get("screen");
  console.log(width);

  if (width > 500) return large;
  return small;
};

export const when = (condition: any, data?: any) => {
  return Boolean(condition) ? data : null;
};
