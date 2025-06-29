import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface NotFoundProps {
  title?: string;
  message?: string;
  buttonText?: string;
  onPress?: () => void;
  iconName?: keyof typeof MaterialIcons.glyphMap;
  iconSize?: number;
}

const NotFound: React.FC<NotFoundProps> = ({
  title = "No Results Found",
  message = "We couldn't find what you're looking for. Try searching again.",
  buttonText = "Go Back",
  onPress,
  iconName = "search-off",
  iconSize = 80,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <MaterialIcons
          name={iconName}
          size={iconSize}
          color="#ffa726"
          style={styles.icon}
        />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>

        {onPress && (
          <TouchableOpacity onPress={onPress} style={styles.button}>
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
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
    color: "#2d3436",
    marginBottom: 12,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: "#636e72",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#ffa726",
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

export default NotFound;
