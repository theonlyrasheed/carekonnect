import React, { useState } from "react";
import styled from "styled-components/native";
import { theme } from "@/constants/theme";

import { Icon } from "@rneui/themed";
import { forwardRef, useRef, useImperativeHandle } from "react";
import { passwordRequirements, validatePassword } from "@/validators/password";
import RoundCheckBox from "@/molecules/CheckList/RoundCheckBox";
import {
  KeyboardAvoidingView,
  KeyboardAvoidingViewComponent,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { getPossibleKeyboardType } from "@/utils/getPossibleKeyboardType";
import { ThemedView } from "@/components/ThemedView";
const colors = theme.colors;

export interface ICustomInput extends Partial<TextInputProps> {
  label: string;
  value: string;
  setValue?: React.Dispatch<React.SetStateAction<any>>;
  type?: string;
  iconName?: string;
  iconType?: string;
  onChange?: (text: any) => void;
  onPress?: () => void;
  handleIconToggle?: () => void;
  errorMessage?: string | React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  inputStyle?: TextInputProps["style"];
  style?: ViewStyle;
  labelStyle?: ViewStyle;
  [key: string]: any;
}

export const CustomInput = forwardRef(
  (
    {
      label,
      value,
      setValue,
      type,
      onChange,
      errorMessage,
      placeholder,
      multiline,
      numberOfLines,
      maxLength,
      onPress,
      disabled,
      readOnly,
      handleIconToggle,
      iconName,
      iconType,
      keyboardType,
      ...props
    }: ICustomInput,
    ref,
  ) => {
    const inputRef = useRef(null); // Create a ref for the input element

    const [isFocused, setIsFocused] = useState(false);
    const [innerValue, setInnerValue] = useState(value);
    const [isPasswordVisible, setIsPasswordVisible] = useState(true);

    const handleInputFocus = () => {
      setIsFocused(true);
    };

    const togglePasswordVisibility = () => {
      setIsPasswordVisible(!isPasswordVisible);
    };

    const handleIconToggleOnPress = () => {
      if (type === "password") {
        togglePasswordVisibility();
      } else {
        handleIconToggle?.();
      }
    };

    // Expose the inputRef through the ref passed to the component
    useImperativeHandle(ref, () => ({
      focus: () => {
        // If the inputRef is available, focus on it
        if (inputRef.current) {
          (inputRef.current as any)?.focus();
        }
      },
    }));

    props.validationOptions?.validate;
    return (
      <>
        <>
          <Container
            onPress={onPress}
            $disabled={!!disabled}
            style={[
              {
                borderRadius: 10,
              },
              props?.style,
            ]}
          >
            {label && (
              <Label
                style={[props.labelStyle]}
                isFocused={isFocused || !!readOnly || !!disabled}
              >
                {label}
              </Label>
            )}
            <InputContainer>
              <Input
                autoCapitalize="none"
                enterKeyHint={"next"}
                inputMode={getPossibleKeyboardType(keyboardType || type, props?.name)}
                {...props}
                keyboardType={getPossibleKeyboardType(keyboardType || type, props?.name)}
                // @ts-ignore
                ref={ref || inputRef} // Pass the inputRef to the Input component
                onPressIn={onPress}
                value={value}
                onChangeText={(text) => {
                  onChange?.(text.trimStart());
                  setValue?.(text.trimStart());
                }}
                placeholder={placeholder}
                onFocus={handleInputFocus}
                $errorMessage={errorMessage}
                secureTextEntry={type === "password" && isPasswordVisible}
                multiline={multiline}
                textAlignVertical={"top"}
                numberOfLines={numberOfLines}
                maxLength={maxLength}
                editable={!readOnly && !disabled}
                style={[
                  !label && { paddingTop: 0 },
                  multiline && { minHeight: 240, maxHeight: 340 },
                  props.inputStyle,
                ]}
              />
              <IconInput onPress={handleIconToggleOnPress}>
                {type === "password" && (
                  <Icon
                    name={isPasswordVisible ? "eye-slash" : "eye"}
                    size={30}
                    type="font-awesome"
                  />
                )}
                {iconName && (
                  <Icon
                    name={iconName ?? ""}
                    size={20}
                    type={iconType}
                    color={colors.border}
                  />
                )}
              </IconInput>
            </InputContainer>
            {errorMessage &&
              (!props.validationOptions?.hideErrorMessage! ||
                (props.validationOptions?.validate && type === "password")) && (
                <ThemedView style={{ marginTop: 5 }}>
                  <InputError>{errorMessage}</InputError>
                </ThemedView>
              )}
          </Container>

          {props.validationOptions?.validate &&
            type === "password" &&
            value && (
              <View style={{ marginTop: 5 }}>
                {passwordRequirements.map((el, i) => (
                  <Requirement key={i}>
                    <RoundCheckBox
                      label={el}
                      checked={!validatePassword(value || "").includes(i)}
                    />
                  </Requirement>
                ))}
              </View>
            )}
        </>
      </>
    );
  },
);

const Container = styled.Pressable<{
  $disabled: boolean;
  $errorMessage?: string | React.ReactNode;
}>`
  display: flex;
  flex-direction: column;
  background-color: ${({ $disabled }) =>
    $disabled ? colors.gray4 : colors.input};

  ${({ $errorMessage }) =>
    $errorMessage
      ? `
    margin-bottom: -15px;
    `
      : ""};
`;

export const Label = styled.Text<{ isFocused: boolean }>`
  font-size: 12px;
  font-family: NunitoSans;
  color: ${({ isFocused }) => (isFocused ? colors.primary : colors.text)};
  padding-bottom: 8px;
  position: absolute;
  left: 10px;
  top: 10px;
  z-index: -11;
`;

const InputContainer = styled.View`
  position: relative;
`;

const Input = styled.TextInput<{
  $errorMessage?: string | React.ReactNode;
  multiline?: boolean;
}>`
  background-color: transparent;
  color: ${colors.primary};
  font-size: 15px;
  font-family: NunitoSans;
  width: 100%;
  padding: 25px 12px 0px;
  ${({ multiline }) =>
    multiline ? `min-height: 150px; padding-top: 40px;` : `height: 60px;`}
  z-index: 1;
`;

const IconInput = styled.Pressable`
  position: absolute;
  top: 0;
  bottom: 0;
  justify-content: center;
  right: 15px;
  z-index: 2;
`;
export const InputError = styled.Text`
  font-size: 15px;
  color: ${colors.error};
  margin: 0 10px 5px;
  position: absolute;
  padding-top: 5px;
  left: 0;
  right: 0;
`;

export const Requirement = styled.View`
  gap: 3px;
  padding: 5px 0;
`;
export default CustomInput;
