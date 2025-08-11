import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  StyleProp,
  ViewStyle,
  TextInputProps,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Colors } from "@/constants/Colors";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useState } from "react";
import TextStyles from "@/constants/TextStyles";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

interface InputProps extends TextInputProps {
  label?: string;
  placeholder?: string;
  keyboardType?:
    | "default"
    | "numeric"
    | "email-address"
    | "numbers-and-punctuation"
    | "url"
    | "number-pad"
    | "phone-pad"
    | "name-phone-pad"
    | "decimal-pad"
    | "twitter"
    | "web-search"
    | "visible-password";
  secure?: boolean;
  type?: string;
  name: string;
  error?: string | null;
  required?: boolean;
  containerViewStyle?: StyleProp<ViewStyle>;
  onChangeText: (text: string) => void;
  showIcon?:
    | "user"
    | "email"
    | "password"
    | "phone"
    | "address"
    | "logistics"
    | string;
  iconSvg?: React.ReactNode;
  inputStyles?: object;
  multiline?: boolean;
  numberOfLines?: number;
  textAlignVertical?: "top" | "auto" | "bottom" | "center" | undefined;
  hideIcon?: boolean;
  disabled?: boolean;
  onIconPress?: () => void;
  placeholderTextColor?: string;
}

const Input = React.forwardRef<TextInput, InputProps>(
  (
    {
      label,
      placeholder,
      keyboardType = "default",
      secure = false,
      type,
      onChangeText,
      name,
      error,
      required,
      showIcon,
      containerViewStyle,
      inputStyles,
      multiline = false,
      numberOfLines = 1,
      textAlignVertical = "top",
      disabled = false,
      onIconPress,
      placeholderTextColor,
      ...rest
    },
    ref
  ) => {
    const [showText, setShowText] = useState(secure);
    const [isFocused, setIsFocused] = useState(false);

    const inputIcon = () => {
      if (!showIcon && rest.iconSvg) {
        return rest.iconSvg;
      }
      const iconProps = {
        size: 24,
        color: Colors.light.text,
        onPress: onIconPress,
      };

      if (showIcon) {
        switch (showIcon) {
          case "user":
            return <FontAwesome name="user-circle-o" {...iconProps} />;
          case "email":
            return <Ionicons name="mail" {...iconProps} />;
          case "password":
            return <Feather name="lock" {...iconProps} />;

          case "phone":
            return <FontAwesome name="phone" {...iconProps} />;

          case "address":
            return <FontAwesome name="map-marker" {...iconProps} />;
          case "logistics":
            return <Ionicons name="car-outline" {...iconProps} />;
          default:
            if (showIcon) {
              return <Ionicons name={showIcon as any} {...iconProps} />;
            }
            return null;
        }
      }
    };

    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        shouldRasterizeIOS
        enabled
        style={[styles.inputAndErrorContainer, containerViewStyle]}
      >
        <View
          style={[
            styles.inputAndIconContainer,
            isFocused && styles.inputFocused,
            disabled && styles.disabledInput,
          ]}
        >
          {
            // If hideIcon is true, don't show the icon
            !rest.hideIcon && (
              <View style={styles.iconContainer}>{inputIcon()}</View>
            )
          }

          <View
            style={[
              styles.inputAndLabelContainer,
              (!label || rest.hideIcon) && styles.labelWithoutIcon,
            ]}
          >
            {label && <Text style={styles.label}>{label}</Text>}

            <View style={styles.inputContainer}>
              <KeyboardAvoidingView>
                <TextInput
                  ref={ref}
                  style={[styles.input, inputStyles]}
                  placeholder={placeholder}
                  placeholderTextColor={
                    placeholderTextColor || Colors.OTHERS.ARGENT
                  }
                  keyboardType={keyboardType ?? type}
                  secureTextEntry={showText}
                  onChangeText={onChangeText}
                  onFocus={() => {
                    setIsFocused(true);
                  }}
                  onBlur={() => {
                    setIsFocused(false);
                  }}
                  multiline={multiline}
                  numberOfLines={numberOfLines}
                  editable={!disabled}
                  {...rest}
                />
              </KeyboardAvoidingView>
            </View>
          </View>

          {type === "password" && (
            <Pressable onPress={() => setShowText(!showText)}>
              {showText ? (
                <FontAwesome5
                  name="eye-slash"
                  size={20}
                  color={Colors.light.text}
                />
              ) : (
                <FontAwesome5 name="eye" size={20} color={Colors.light.text} />
              )}
            </Pressable>
          )}
        </View>

        {error && (
          <Text style={{ color: "red", fontSize: 12, paddingRight: 19 }}>
            {error}
          </Text>
        )}
      </KeyboardAvoidingView>
      // </View>
    );
  }
);

const styles = StyleSheet.create({
  inputAndErrorContainer: {
    backgroundColor: "transparent",
    gap: 15,
    width: "100%",
  },
  inputAndIconContainer: {
    backgroundColor: "#EFF2E7",
    paddingRight: 16,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    borderBottomWidth: 1,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderColor: Colors.BROWN.BASE,
    width: "100%",
  },
  iconContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: 56,
    width: 46,
  },
  labelWithoutIcon: {
    marginLeft: 16,
  },
  inputAndLabelContainer: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    flex: 1,
  },
  inputContainer: {
    gap: 2,
    minWidth: "100%",
  },
  label: {
    ...TextStyles.BODY.SM,
    fontSize: 12,
    color: Colors.GREEN.ELEVEN,
    // marginLeft: -35,
    // marginTop: -15,
  },
  input: {
    ...TextStyles.BODY.LG,
    color: Colors.light.text,
    minHeight: 24,
    // width: 225,
    width: "100%",
    fontWeight: "500",
  },
  disabledInput: {
    opacity: 0.5,
  },
  inputFocused: {
    borderBottomWidth: 2,
    borderColor: Colors.GREEN.ELEVEN,
    color: Colors.dark.text,
  },
  bottomModal: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});

Input.displayName = "Input";

export default Input;
