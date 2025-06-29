import { StyleSheet, Text, View, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";

const SliderIndicator = ({
  sliderItems,
  activeIndex,
  wrapperStyle,
}: {
  sliderItems: any[];
  activeIndex: number;
  wrapperStyle?: ViewStyle;
}) => {
  return (
    <View style={[styles.dotContainer, wrapperStyle]}>
      {sliderItems.map((_: any, index: number) => (
        <View
          key={index}
          style={[styles.dot, activeIndex === index && styles.activeDot]}
        />
      ))}
    </View>
  );
};

export default SliderIndicator;

const styles = StyleSheet.create({
  dotContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    minWidth: 96,
    height: 24,
    backgroundColor: Colors.OTHERS.BILLABONG,
    paddingHorizontal: 12,
    gap: 8,
    borderRadius: 100,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 50,
    backgroundColor: "#446832",
    opacity: 0.3,
  },
  activeDot: {
    width: 8,
    height: 8,
    backgroundColor: "#446832",
    opacity: 1,
  },
});
