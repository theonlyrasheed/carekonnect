import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";
import React from "react";
import Button from "../global/Button";
import { Colors } from "@/constants/Colors";
import { IButtonVariant } from "@/interfaces/general";
import { TouchableWithoutFeedback } from "react-native";

interface SettingsModalContentProps {
  title: string;
  description?: string;
  onAction?: () => void;
  actionText?: string;
  cancelText?: string;
  onDismiss?: () => void;
  titleStyle?: TextStyle;
  descriptionStyle?: TextStyle;
  containerStyle?: ViewStyle;
  actionButtonStyle?: ViewStyle;
  cancelButtonStyle?: ViewStyle;
  position?: "top" | "center" | "bottom";
  actionBtnVariant?: IButtonVariant;
  cancelBtnVariant?: IButtonVariant;
  children?: React.ReactNode;
  hasChildren?: boolean;
}

const SettingsModalContent = ({
  title,
  description,
  onAction,
  actionText,
  cancelText,
  onDismiss,
  titleStyle,
  descriptionStyle,
  containerStyle,
  actionButtonStyle,
  cancelButtonStyle,
  position = "bottom",
  actionBtnVariant,
  cancelBtnVariant,
  ...props
}: SettingsModalContentProps) => {
  return (
    <TouchableWithoutFeedback onPress={onDismiss}>
      <View style={[styles.overlay, styles[position]]}>
        <View
          style={[styles.container, containerStyle]}
          onStartShouldSetResponder={() => true}
        >
          <Text style={[styles.title, titleStyle]}>{title}</Text>
          <Text style={[styles.description, descriptionStyle]}>
            {description}
          </Text>

          <View style={styles.buttonContainer}>
            {props.hasChildren ? props.children : null}

            {cancelText && (
              <Button
                onPress={onDismiss}
                text={cancelText}
                variant={cancelBtnVariant || "primary"}
                extraStyles={[cancelButtonStyle]}
              />
            )}
            {actionText && (
              <Button
                onPress={onAction}
                variant={actionBtnVariant}
                text={actionText}
                extraStyles={[actionButtonStyle]}
              />
            )}
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  top: {
    justifyContent: "flex-start",
  },
  center: {
    justifyContent: "center",
  },
  bottom: {
    justifyContent: "flex-end",
  },
  container: {
    paddingHorizontal: 24,
    paddingVertical: 36,
    backgroundColor: Colors.light.background,
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    width: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 28,
    color: Colors.OTHERS.DEAD_PIXEL,
  },
  buttonContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 16,
    width: "100%",
  },
});

export default SettingsModalContent;
