import React from "react";
import {
  FlatList,
  FlatListProps,
  StyleSheet,
  View,
  ViewStyle,
  ListRenderItem,
  useWindowDimensions,
} from "react-native";

interface CustomGridProps<T> extends Omit<FlatListProps<T>, "renderItem"> {
  data: T[];
  renderItem: ListRenderItem<T>;
  itemMinWidth?: number; // Minimum width for each item
  itemStyle?: ViewStyle;
  gridContainerStyle?: ViewStyle;
  itemSpacing?: number;
}

const CustomGrid = <T extends any>({
  data,
  renderItem,
  itemMinWidth = 150, // Default minimum width for items
  itemStyle,
  gridContainerStyle,
  itemSpacing = 8,
  ...rest
}: CustomGridProps<T>) => {
  const { width } = useWindowDimensions();

  // Calculate number of columns based on screen width and item minimum width
  const numColumns = Math.floor(width / (itemMinWidth + itemSpacing * 2));
  const effectiveNumColumns = Math.max(1, numColumns); // Ensure at least 1 column

  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => index.toString()}
      renderItem={(itemInfo) => (
        <View
          style={[
            styles.itemContainer,
            {
              width: `${100 / effectiveNumColumns}%`,
              paddingHorizontal: itemSpacing,
            },
            itemStyle,
          ]}
        >
          {renderItem(itemInfo)}
        </View>
      )}
      contentContainerStyle={[
        styles.gridContainer,
        { paddingHorizontal: itemSpacing },
        gridContainerStyle,
      ]}
      numColumns={effectiveNumColumns}
      {...rest}
    />
  );
};

const styles = StyleSheet.create({
  gridContainer: {
    paddingBottom: 16,
  },
  itemContainer: {
    marginBottom: 16,
  },
});

export default CustomGrid;