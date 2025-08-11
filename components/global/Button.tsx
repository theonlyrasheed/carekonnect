import React, { useRef, useState } from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  GestureResponderEvent,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Animated,
  StyleProp,
  RegisteredStyle,
} from "react-native";
import TextStyles from "@/constants/TextStyles";
import { Colors } from "@/constants/Colors";
import { IButtonVariant } from "@/interfaces/general";

type ButtonProps = {
  text?: string | undefined;
  onPress?: (event: GestureResponderEvent) => void;
  backgroundColor?: string;
  hoverColor?: string;
  borderColor?: string;
  textColor?: string;
  extraStyles?: StyleProp<ViewStyle>;
  disabled?: boolean;
  loading?: boolean;
  variant?: IButtonVariant;
  textStyles?: TextStyle;
  children?: any
};
const Button: React.FC<ButtonProps> = ({
  text,
  onPress,
  backgroundColor = Colors.GREEN.EIGHT, // Default to green background
  hoverColor = Colors.BROWN.THREE, // change background color to this when clicked
  borderColor = "transparent", // Default to transparent border
  textColor = Colors.OTHERS.WHITE, // Default to white text
  extraStyles,
  disabled,
  loading,
  variant = "primary",
  textStyles,
  children,
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const backgroundColorAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    setIsPressed(true);
    Animated.timing(backgroundColorAnim, {
      toValue: 1, // Target color when pressed
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handlePressOut = () => {
    setIsPressed(false);
    Animated.timing(backgroundColorAnim, {
      toValue: 0, // Original color when released
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const background = backgroundColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [backgroundColor, hoverColor], // Original and target colors
  });

  const getSpinnerColor = () => {
    if (disabled) return Colors.OTHERS.BLACK_HALLOW;
    if (variant) {
      switch (variant) {
        case "primary":
          return "#ffffff";
        case "secondary":
          return Colors.GREEN.ELEVEN;
        case "danger":
          return Colors.RED.SEVEN;
        case "tertiary":
          return Colors.BROWN.THREE;
        default:
      return textColor || Colors.OTHERS.WHITE;
      }
    }
    return textColor || Colors.OTHERS.WHITE;
  };

  return (
    <Pressable
      disabled={disabled}
      style={[
        variant
          ? [
              variant === "primary" && styles.primary,
              variant === "secondary" && styles.secondary,
              variant === "danger" && styles.secondary,
            ]
          : [styles.button, { backgroundColor, borderColor }],
        // general styles
        extraStyles,
        disabled && { backgroundColor: Colors.OTHERS.BLACK_HALLOW_FADE, borderWidth: 0 }
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={[
          variant ? [] : [styles.button, { backgroundColor: background }],
          // general styles
          {
            width: "100%",
            paddingHorizontal: 24,
          },
        ]}
      >
  {loading && <ActivityIndicator color={getSpinnerColor()} />}
        {!loading && (
          <Text
            style={[
              variant
                ? [
                    variant === "primary" && styles.buttonText,
                    variant === "secondary" && styles.secondaryText,
                    variant === "danger" && styles.dangerText,
                  ]
                : [styles.buttonText, { color: textColor }], textStyles,
          disabled && { color: Colors.OTHERS.BLACK_HALLOW, opacity: 0.5 },
            ]}
          >
            {text || children}
          </Text>
        )}
      </Animated.View>
    </Pressable>
  );
};

const sharedButtonStyles = {
  borderWidth: 1,
  height: 56,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 28,
  overflow: "hidden",
  width: "100%",
} as const;

const sharedButtonTextStyles = {
  ...TextStyles.BODY.LG,
  fontWeight: "700",
  textAlign: "center",
} as const;

const styles = StyleSheet.create({
  button: {
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    height: 56,
    gap: 8,
  } as ViewStyle,
  buttonText: {
    ...sharedButtonTextStyles,
  color: Colors.OTHERS.WHITE,
  } as TextStyle,
  primary: {
    ...sharedButtonStyles,
    backgroundColor: Colors.GREEN.EIGHT,
    borderColor: "transparent",
  },
  // danger shares the same button styles as secondary but different text colors
  secondary: {
    ...sharedButtonStyles,
  backgroundColor: Colors.OTHERS.WHITE,
    borderColor: Colors.OTHERS.SUGAR_PINE,
  },
  secondaryText: {
    ...sharedButtonTextStyles,
    color: Colors.GREEN.ELEVEN,
  },
  dangerText: {
    ...sharedButtonTextStyles,
    color: Colors.RED.SEVEN,
  },
  tertiaryText: {
    ...sharedButtonTextStyles,
    color: Colors.BROWN.THREE,
  },
});

export default Button;
