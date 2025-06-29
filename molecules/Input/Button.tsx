import React from "react";
import {
  StyleSheet,
  Text,
  Pressable,
  TextStyle,
  ViewStyle,
} from "react-native";
import styled from "styled-components/native";
import { theme } from "@/constants/theme";
const colors = theme.colors;

export interface IButtonProps {
  children: any;
  style?: ViewStyle;
  onPress?: () => void;
  textStyle?: TextStyle;
  secondaryColor?: boolean;
  white?: boolean;
  disabled?: boolean;
  border?: boolean;
  color?: string;
  [key: string]: any;
}

const Button: React.FunctionComponent<IButtonProps> = ({
  children,
  style,
  onPress,
  textStyle,
  secondaryColor,
  disabled,
  border,
  color,
  glass,
  rounded,
  outline,
  white,
}) => {
  return (
    <Pressable
      style={[
        styles.button,
        secondaryColor && styles.secondaryButton,
        disabled && styles.disabledButton,
        (border || outline) && [styles.border, color && { borderColor: color }],
        (border || outline) &&
          secondaryColor && [
            styles.borderSecondary,
            color && { borderColor: color },
          ],

        disabled &&
          border && [styles.borderDisabled, color && { borderColor: color }],
        // glass && styles.glass,
        rounded && styles.rounded,
        white && styles.whiteButton,
        style,
      ]}
      onPress={disabled ? undefined : onPress}
    >
      <Text
        style={[
          styles.buttonText,
          secondaryColor && styles.secondaryButtonText,
          disabled && styles.disabledButtonText,
          border && styles.borderText,
          glass && styles.glassText,
          white && styles.whiteText,
          disabled && border && styles.disabledButtonText,
          color && [{ color }],

          textStyle,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
};

export const SmallButton = ({ children, ...props }: IButtonProps) => (
  <SmallCustomButton
    {...props}
    textStyle={
      [
        { fontSize: 14, fontFamily: "NunitoSans", padding: 0, margin: 0 },
        props.textStyle,
      ] as any
    }
  >
    {children}
  </SmallCustomButton>
);

const SmallCustomButton = styled(Button)`
  padding: 0 20px;
  height: 35px;
  flex-shrink: 0;
`;

const CustomButton = styled(Button)`
  width: 114px;
  height: 33px;
  flex-shrink: 0;
  padding: 0;
`;
const CustomButtonText = styled.Text`
  color: ${colors.primary};
  font-family: NunitoSans_700Bold;
  font-size: 12px;
  font-style: normal;
  font-weight: 700;
`;
const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 60,
    paddingVertical: 13,
    borderRadius: 64,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    // boxShadow: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
  },
  xs: {
    height: 60 / 3,
    paddingVertical: 13 / 3,
    borderRadius: 64,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    // boxShadow: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
  },
  buttonText: {
    fontSize: 18,
    color: colors.secondary,
    fontFamily: "NunitoSans_700Bold",
  },
  secondaryButtonText: {
    color: colors.primary,
  },
  disabledButtonText: {
    color: colors.border,
  },
  secondaryButton: {
    backgroundColor: `${colors.secondary}`,
    borderColor: `${colors.secondary}`,
  },
  whiteButton: {
    backgroundColor: `${colors.white}`,
    borderColor: `${colors.white}`,
  },
  disabledButton: {
    backgroundColor: `${colors.gray5}`,
    borderColor: `${colors.gray5}`,
  },
  border: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: "transparent",
  },
  borderText: {
    color: colors.primary,
  },
  whiteText: {
    color: colors.primary,
  },
  borderSecondaryText: {
    color: colors.secondary,
  },
  borderSecondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  borderDisabled: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.gray5,
  },
  glass: {
    backgroundColor: colors.glass,
    borderColor: colors.white,
    borderWidth: 1,
  },
  glassText: {
    color: colors.white,
  },
  rounded: {
    borderRadius: 55,
  },
});

export default Button;
