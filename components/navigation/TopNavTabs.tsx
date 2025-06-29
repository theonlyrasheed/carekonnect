import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ViewStyle,
  StyleProp,
  DimensionValue,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { ScaledSheet } from "react-native-size-matters";
import { ViewProps } from "react-native";

interface TopNavigationProps<T> {
  children: React.ReactNode;
  tabs: T[];
  activeTab: T;
  setActiveTab: (tab: T) => void;
  wrapperStyle?: StyleProp<ViewStyle>;
  BottomComponent?: (type: {
    activeTab: T;
    [key: string]: any;
  }) => React.ReactElement | React.ReactNode;
}

const TopNavigation = <T extends String>({
  children,
  tabs,
  activeTab,
  setActiveTab,
  wrapperStyle,
  BottomComponent,
}: TopNavigationProps<T>) => {
  const minTabWidth: DimensionValue =
    tabs.length > 3 ? 120 : `${100 / Math.min(tabs.length, 3)}%`;

  return (
    <View style={[styles.container, wrapperStyle]}>
      <FlatList
        data={tabs}
        keyExtractor={(tab) => tab.toString()}
        horizontal
        contentContainerStyle={[
          styles.tabContainer,
          { width: tabs.length > 3 ? tabs.length * 120 : "100%" },
        ]}
        // contentContainerStyle={[styles.tabContainer]}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.tab, activeTab === item && styles.activeTab]}
            onPress={() => setActiveTab(item)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === item && styles.activeTabText,
              ]}
              allowFontScaling
              adjustsFontSizeToFit
              minimumFontScale={16}
              maxFontSizeMultiplier={0}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
        snapToAlignment="center"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
      />

      <View style={styles.content}>
        {children}
        {BottomComponent?.({ activeTab })}
      </View>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {},
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.OTHERS.MORNING_HAZE,
    width: "100%",
    height: 50,
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  tab: {
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: Colors.GREEN.ELEVEN,
  },
  tabText: {
    fontSize: "13@ms",
    color: Colors.OTHERS.RIPE_OLIVE,
    textAlign: "center",
  },
  activeTabText: {
    color: Colors.GREEN.ELEVEN,
    fontWeight: "bold",
  },
  content: {},
});

export default TopNavigation;
