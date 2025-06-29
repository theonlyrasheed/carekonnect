import React from "react";
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  ViewStyle,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import Spacer from "../global/Spacer";

interface Props {
  children: React.ReactNode;
  useDefaultPadding?: boolean;
  wrapperStyle?: ViewStyle;
  spacer?: number;
}

const FormWrapper = ({
  useDefaultPadding = true,
  wrapperStyle,
  ...props
}: Props) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      style={[styles.keyboardAvoiding, wrapperStyle]}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={[useDefaultPadding && styles.containerPadding]}
        >
          {props.children}
          <Spacer space={props.spacer || 50} />
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  containerPadding: {
    flex: 1,
    paddingHorizontal: 26,
  },
  keyboardAvoiding: {
    flex: 1,
  },
});

export default FormWrapper;
