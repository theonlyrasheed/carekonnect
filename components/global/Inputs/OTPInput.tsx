import { Colors } from "@/constants/Colors";
import { useState, type RefObject } from "react";
import { Text } from "react-native";
import { TextInput, View, StyleSheet, ViewStyle } from "react-native";

interface OTPInputProps {
  codes: string[];
  refs: RefObject<TextInput>[];
  errorMessages: string[] | undefined;
  onChangeCode: (text: string, index: number) => void;
  config: OTPInputConfig;
  containerStyle?: ViewStyle;
  showErrorMessages?: boolean;
}

interface OTPInputConfig {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  errorColor: string;
  focusColor: string;
}

export default function OTPInput({
  codes,
  refs,
  errorMessages,
  onChangeCode,
  config, // Receive the configuration object as a prop
  ...props
}: OTPInputProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      width: "100%",
      justifyContent: "center",
      gap: 10,
    },
    input: {
      fontSize: 16,
      fontWeight: "600",
      height: 50,
      width: 50,
      textAlign: "center",
      backgroundColor: config.backgroundColor,
      color: config.textColor,
      borderColor: config.borderColor,
      borderBottomWidth: 1,
    },
    errorInput: {
      borderColor: config.errorColor,
      color: config.errorColor,
    },
    focusedInput: {
      borderColor: config.focusColor,
    },

    errorText: {
      color: Colors.RED.SEVEN,
      textAlign: "center",
      marginBottom: 60,
    },
  });

  const handleFocus = (index: number) => setFocusedIndex(index);
  const handleBlur = () => setFocusedIndex(null);

  return (
    <>
      <View style={[styles.container, props.containerStyle]}>
        {codes.map((code, index) => (
          <TextInput
            key={index}
            autoComplete="one-time-code"
            enterKeyHint="next"
            style={[
              styles.input,
              errorMessages && styles.errorInput,
              focusedIndex === index && styles.focusedInput,
            ]}
            inputMode="numeric"
            onChangeText={(text) => onChangeCode(text, index)}
            value={code}
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            maxLength={index === 0 ? codes.length : 1}
            ref={refs[index]}
            onKeyPress={({ nativeEvent: { key } }) => {
              if (key === "Backspace" && index > 0) {
                onChangeCode("", index - 1);
                refs[index - 1]!.current!.focus();
              }
            }}
          />
        ))}
      </View>
      {errorMessages &&
        props.showErrorMessages &&
        errorMessages.map((message, index) => (
          <Text key={index} style={styles.errorText}>
            {message}
          </Text>
        ))}
    </>
  );
}
