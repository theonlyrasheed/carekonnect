import { StyleSheet, Text, View } from "react-native";
import React from "react";
import TextStyles from "@/constants/TextStyles";

const HeadingAndDescription = ({
  heading,
  description,
}: {
  heading: string;
  description?: string;
}) => {
  return (
    <View style={styles.titleAndDescriptionContainer}>
      <Text style={styles.heading}>{heading}</Text>
      {description && <Text style={styles.descriptionText}>{description}</Text>}
    </View>
  );
};

export default HeadingAndDescription;

const styles = StyleSheet.create({
  titleAndDescriptionContainer: {
    gap: 12,
    width: "100%",
    alignItems: "flex-start",
  },
  heading: {
    ...TextStyles.HEADING.MD,
    textAlign: "left",
  },
  descriptionText: {
    ...TextStyles.BODY.LGLight,
    lineHeight: 26,
  },
});
