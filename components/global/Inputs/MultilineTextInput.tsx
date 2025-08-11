import useAutoScroll from "@/hooks/useAuthScroll";
import useAppStore from "@/store/zustand/app.zustand";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";

interface MultilineTextInputProps extends TextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
  errorMessage?: string;
  inputStyles?: object;
  labelInside?: boolean;
}

const MultilineTextInput: React.FC<MultilineTextInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder = "Enter text...",
  maxLength,
  errorMessage,
  inputStyles,
  labelInside = false,
  ...rest
}) => {
  const {scrollToRef} = useAutoScroll()
  const inputRef = React.useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'position'}>
      <View style={styles.container}>
        {!labelInside && label && <Text style={styles.label}>{label}</Text>}

        {labelInside ? (
          <View
            style={[
              styles.inputWrapperInside,
              isFocused && styles.inputFocusedInside,
            ]}
          >
            {label && <Text style={styles.labelInside}>{label}</Text>}
            <TextInput
              style={[styles.inputInside, inputStyles]}
              value={value}
              onChangeText={onChangeText}
              placeholder={placeholder}
              placeholderTextColor={Colors.OTHERS.ARGENT}
              multiline
              maxLength={maxLength}
              onFocus={() => {
                setIsFocused(true);
                scrollToRef(inputRef, 1500);
              }}
              onBlur={() => setIsFocused(false)}
              ref={inputRef}
              textAlignVertical="top"
              {...rest}
            />
          </View>
        ) : (
          <TextInput
            style={[styles.input, inputStyles]}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={Colors.OTHERS.ARGENT}
            multiline
            maxLength={maxLength}
            onFocus={() => {
              scrollToRef(inputRef, 1500);
            }}
            ref={inputRef}
            {...rest}
          />
        )}

        {maxLength && (
          <Text style={styles.charCounter}>
            {value.length}/{maxLength}
          </Text>
        )}

        {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
      </View>
    </KeyboardAvoidingView>
  );
};

export default MultilineTextInput;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    ...TextStyles.BODY.MD,
    fontWeight: "600",
    marginBottom: 5,
    color: Colors.OTHERS.NIGHTMARE,
  },
  input: {
    borderWidth: 1,
    borderColor: "#B0BEC5",
    borderRadius: 4,
    padding: 10,
    fontSize: 14,
    color: "#212121",
    minHeight: 100,
    textAlignVertical: "top",
  },
  // Inside label variant (mimics TextInput component style)
  inputWrapperInside: {
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    paddingRight: 16,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderColor: Colors.BROWN.BASE,
  },
  inputFocusedInside: {
    borderBottomWidth: 2,
    borderColor: Colors.GREEN.ELEVEN,
  },
  labelInside: {
    ...TextStyles.BODY.SM,
    fontSize: 12,
    color: Colors.GREEN.ELEVEN,
    marginBottom: 6,
  },
  inputInside: {
    ...TextStyles.BODY.LG,
    color: Colors.light.text,
    minHeight: 100,
    width: "100%",
    fontWeight: "500",
  },
  charCounter: {
    fontSize: 12,
    color: "#9E9E9E",
    marginTop: 5,
    alignSelf: "flex-end",
  },
  errorText: {
    color: "#D32F2F",
    fontSize: 12,
    marginTop: 5,
  },
});
