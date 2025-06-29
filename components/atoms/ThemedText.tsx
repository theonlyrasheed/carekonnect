import { Text, type TextProps, StyleSheet } from "react-native";

import { useThemeColor } from "@/hooks/useThemeColor";
import TextStyles from "@/constants/TextStyles";
import { ScaledSheet } from "react-native-size-matters";
import { Colors } from "@/constants/Colors";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: "default" | "title" | "defaultSemiBold" | "subtitle" | "link" | "description" | "heading-sm" | "heading-sm-bold";
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor },(lightColor || darkColor || 'text' as any));

  return (
    <Text
      style={[
        { color },
        type === "default" ? styles.default : undefined,
        type === "title" ? styles.title : undefined,
        type === "defaultSemiBold" ? styles.defaultSemiBold : undefined,
        type === "subtitle" ? styles.subtitle : undefined,
        type === "link" ? styles.link : undefined,
        type === "description" ? styles.description : undefined,
        type === "heading-sm" ? styles.SMRegular : undefined,
        type === "heading-sm-bold" ? styles.SMRegularBold : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = ScaledSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 64,
    color: Colors.OTHERS.BLACK_HALLOW,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: '24@ms',
    fontWeight: "600",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: '20@ms',
  },
  description: {
    fontSize: 12,
    lineHeight: '20@ms',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    lineHeight: '20@ms',
  },
  link: {
    lineHeight: '30@ms',
    fontSize: 16,
    color: "#0a7ea4",
  },
  SMRegular: {
    ...TextStyles.HEADING.SMRegular,
  } as any,
  SMRegularBold: {
    ...TextStyles.HEADING.SMMedium,
  } as any
});
