import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import { useState, type RefObject } from "react";
import { Text } from "react-native";
import { TextInput, View, StyleSheet, ViewStyle } from "react-native";

interface OTPInputProps {
  codes: string;
  errorMessages: string[] | undefined;
  onChangeCode: (text: string, index: number) => void;
  containerStyle?: ViewStyle;
  showErrorMessages?: boolean;
  boxStyle?: ViewStyle
}

export default function OTPCodeInput({
  codes,
  errorMessages,
  onChangeCode,
  boxStyle,
  ...props
}: OTPInputProps) {
  
  return (
    <>
      <View style={[styles.container, props.containerStyle]}>
        <TextInput
          maxLength={4}
          value={codes as string}
          autoComplete="one-time-code"
          enterKeyHint="next"
          onChangeText={(text) => onChangeCode(text, 0)}
          inputMode="numeric"
          style={{
            borderWidth: 0,
            width: 50 * 5,
            height: 50,
            position: "absolute",
            zIndex: 1,
            color: "transparent",
            pointerEvents: 'box-none',
            fontSize: 36, 
            letterSpacing: 70,
            paddingLeft: 10
          }}
        />
        {[0, 1, 2, 3].map((_, index) => (
          <View
            key={index}
            style={[
              styles.input,
              index === codes.length && {
               borderBottomColor: 'green' 
              },
              boxStyle,
            ]}
          >
            <Text style={[styles.otpCodeDigit]}>{codes[index]}</Text>
          </View>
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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    gap: 10,
  },
  otpCodeDigit: {
    ...TextStyles.HEADING.MDMedium as any,
    fontSize: 34,
    textAlign: "center",
    paddingTop: 5,
  },
  input: {
    fontSize: 16,
    fontWeight: "600",
    height: 50,
    width: 50,
    textAlign: "center",
    borderBottomWidth: 1,
  },

  errorText: {
    color: Colors.RED.SEVEN,
    textAlign: "center",
    marginBottom: 60,
  },
});
