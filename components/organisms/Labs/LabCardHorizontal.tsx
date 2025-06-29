import { View, Text, Image, ViewStyle, StyleSheet } from "react-native";
import React from "react";
import InitialsAvatar from "@/components/global/InitialsAvatar";
import { Colors } from "@/constants/Colors";
import { getSplitIndex } from "@/utils/general";

export interface Props {
  imageUri?: string;
  labName: string;
  labAddress: string;
  wrapperViewStyle?: ViewStyle;
  phoneNumber?: string;
  email?: string;
}

const LabCardHorizontal: React.FC<Props> = ({
  imageUri,
  labName,
  labAddress,
  wrapperViewStyle,
  phoneNumber,
  email,
}) => {
  return (
    <View style={[styles.container, wrapperViewStyle]}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              accessibilityLabel={`Image of ${labName}`}
            />
          ) : (
            <InitialsAvatar
              firstName={getSplitIndex(labName, 0)}
              lastName={getSplitIndex(labName, 1)}
            />
          )}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.labName} accessibilityRole="header">
            {labName}
          </Text>
          <Text style={styles.labAddress} accessibilityRole="text">
            {labAddress}
          </Text>
        </View>
      </View>

      <View style={styles.contactContainer}>
        <Text style={styles.contactText} accessibilityRole="link">
          {phoneNumber}
        </Text>
        <Text style={styles.contactText} accessibilityRole="link">
          {email}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 10,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    alignItems: "center",
  },
  imageContainer: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 15,
    borderColor: "#000",
    overflow: "hidden",
    backgroundColor: "#ffffff",
  },
  image: {
    width: 74,
    height: 74,
  },
  infoContainer: {
    flex: 1,
  },
  labName: {
    color: Colors.light.text,
    fontWeight: "700",
    marginBottom: 5,
  },
  labAddress: {
    color: Colors.light.text,
    fontSize: 14,
  },
  contactContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    alignItems: "center",
    marginTop: 10,
  },
  contactText: {
    color: Colors.light.text,
    fontWeight: "600",
    maxWidth: "45%",
  },
});

export default LabCardHorizontal;
