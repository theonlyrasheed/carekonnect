import useAutoScroll from "@/hooks/useAuthScroll";
import useAppStore from "@/store/zustand/app.zustand";
import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

interface MultilineTextInputProps extends TextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
  errorMessage?: string;
  inputStyles?: object;
}

const MultilineTextInput: React.FC<MultilineTextInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder = "Enter text...",
  maxLength,
  errorMessage,
  inputStyles,
  ...rest
}) => {
  const {scrollToRef} = useAutoScroll()
  const inputRef = React.useRef(null);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'position'}>
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[styles.input, inputStyles]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9E9E9E"
        multiline={true}
        maxLength={maxLength}
        onFocus={(...data)=> {
          scrollToRef(inputRef, 1500)
        }}
        ref={inputRef}
        {...rest}
      />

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
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
    color: "#000000",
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
