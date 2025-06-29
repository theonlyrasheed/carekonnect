import React, { useState } from "react";
import { StyleSheet, View, FlatList, StyleProp, ViewStyle } from "react-native";
import SliderIndicator from "../global/Slider/SliderIndicator";
import { maxItemsToShowFromArray } from "@/utils/general";

interface HorizontalListProps<T> {
  data: T[];
  renderItem: ({
    item,
    index,
  }: {
    item: T;
    index: number;
  }) => JSX.Element | null;
  itemWidth: number;
  spacing?: number;
  dotContainerStyle?: StyleProp<ViewStyle>;
  dotStyle?: StyleProp<ViewStyle>;
  activeDotStyle?: StyleProp<ViewStyle>;
}

const HorizontalList = <T,>({
  data,
  renderItem,
  itemWidth,
  spacing = 10,
  dotContainerStyle,
  dotStyle,
  activeDotStyle,
}: HorizontalListProps<T>) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (itemWidth + spacing));
    setActiveIndex(index);
  };

  return (
    <View>
      {data && Array.isArray(data) && data.length > 0 && (
        <>
          <FlatList
            data={data || []}
            horizontal
            pagingEnabled
            snapToInterval={itemWidth + spacing}
            decelerationRate="fast"
            contentContainerStyle={{
              paddingHorizontal: spacing / 2,
              gap: spacing,
            }}
            renderItem={renderItem as any} // Type assertion to satisfy TypeScript
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
          />
          <View style={[styles.dotContainer, dotContainerStyle]}>
            {Array.from({ length: data.length / 1.4})?.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  dotStyle,
                  activeIndex === index && [styles.activeDot, activeDotStyle],
                ]}
              />
            ))}
          </View>
        </>
      )}
    </View>
  );
};

export default HorizontalList;

const styles = StyleSheet.create({
  dotContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 50,
    backgroundColor: "#D3D3D3",
  },
  activeDot: {
    backgroundColor: "#446832",
  },
});
