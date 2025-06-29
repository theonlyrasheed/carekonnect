import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TextStyle,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { Feather, Ionicons } from "@expo/vector-icons";

interface FilterPillProps {
  filterText?: string;
  selectedFilter?: string | null;
  onPress?: (e: any) => void;
  onClear?: () => void;
  wrapperStyle?: ViewStyle;
  textStyle?: TextStyle;
  iconSize?: number;
  iconColor?: string;
}

const FilterPill = ({
  filterText = "",
  selectedFilter,
  onPress,
  onClear,
  wrapperStyle,
  textStyle,
  iconSize = 16,
  iconColor = Colors.OTHERS.KYOTO_HOUSE,
}: FilterPillProps) => {
  const hasFilter = filterText.length > 0 || selectedFilter;
  const displayText = selectedFilter || filterText || "Filter";
  
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container, 
        wrapperStyle,
        selectedFilter && styles.activeFilterContainer
      ]}
      activeOpacity={0.7}
    >
      <Text
        style={[
          hasFilter ? styles.filterText : styles.placeholderText,
          selectedFilter && styles.activeFilterText,
          textStyle,
        ]}
        numberOfLines={1}
      >
        {displayText}
      </Text>

      {hasFilter && !selectedFilter ? (
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            onClear?.();
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Feather name="x" size={iconSize} color={iconColor} />
        </TouchableOpacity>
      ) : (
        <Ionicons 
          name={selectedFilter ? "filter" : "filter-outline"} 
          size={iconSize} 
          color={selectedFilter ? Colors.light.primary : iconColor} 
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    height: 56,
    minWidth: 100,
    justifyContent: "space-between",
  },
  activeFilterContainer: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary + '10',
  },
  filterText: {
    fontSize: 14,
    color: Colors.OTHERS.KYOTO_HOUSE,
    marginRight: 8,
    flexShrink: 1,
  },
  activeFilterText: {
    fontWeight: '600',
    color: Colors.light.primary,
  },
  placeholderText: {
    fontSize: 14,
    color: Colors.OTHERS.KYOTO_HOUSE,
    marginRight: 8,
    opacity: 0.8,
  },
});

export default FilterPill;
