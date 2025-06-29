import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface ErrorFallbackProps {
  title?: string;
  message?: string;
  buttonText?: string;
  onPress?: () => void;
  iconName?: keyof typeof MaterialIcons.glyphMap;
  iconSize?: number;
  iconColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  iconStyle?: StyleProp<TextStyle>;
  titleStyle?: StyleProp<TextStyle>;
  messageStyle?: StyleProp<TextStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  buttonTextStyle?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  title = "Oops! Something Went Wrong",
  message = "We encountered an error while trying to load the content. Please try again.",
  buttonText = "Retry",
  onPress,
  iconName = "error-outline",
  iconSize = 80,
  iconColor = "#ff4444",
  containerStyle,
  contentStyle,
  iconStyle,
  titleStyle,
  messageStyle,
  buttonStyle,
  buttonTextStyle,
  children,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.content, contentStyle]}>
        <MaterialIcons
          name={iconName}
          size={iconSize}
          color={iconColor}
          style={[styles.icon, iconStyle]}
        />

        {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}

        {message && (
          <Text style={[styles.message, messageStyle]}>{message}</Text>
        )}

        {children}

        {onPress && (
          <TouchableOpacity
            onPress={onPress}
            style={[styles.button, buttonStyle]}
          >
            <Text style={[styles.buttonText, buttonTextStyle]}>
              {buttonText}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    padding: 20,
  },
  content: {
    alignItems: "center",
    maxWidth: 300,
  },
  icon: {
    marginBottom: 20,
    opacity: 0.8,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#d32f2f",
    marginBottom: 12,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: "#757575",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#d32f2f",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default ErrorFallback;