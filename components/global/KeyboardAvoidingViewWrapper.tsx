import React, { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  KeyboardAvoidingViewProps,
  Platform,
  ScrollView,
  StyleSheet,
  ViewStyle,
} from "react-native";

interface KeyboardAvoidingViewWrapperProps extends KeyboardAvoidingViewProps {
  children: ReactNode;
  style?: ViewStyle | ViewStyle[];
}

const KeyboardAvoidingViewWrapper: React.FC<
  KeyboardAvoidingViewWrapperProps
> = ({ children, style, ...props }) => {
  return (
    <KeyboardAvoidingView
      style={[styles.container, style]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      {...props}
    >
      <ScrollView contentContainerStyle={styles.scrollView}>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flexGrow: 1,
  },
});

export default KeyboardAvoidingViewWrapper;
