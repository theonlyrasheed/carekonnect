import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import React, { useState } from "react";
import { tabs } from "@/store/navigation/tabs";
import NavIconContainer from "../molecules/NavIconContainer";
import { Colors } from "@/constants/Colors";
import MoreTabsModal from "./MoreTabsModal";
import { router } from "expo-router";

const TabBar = ({ state, descriptors, navigation }: any) => {
  const [showMoreMenus, setShowMoreMenus] = useState(false);

  return (
    <View style={styles.tabbar}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];

        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        if (["_sitemap", "+not-found"].includes(route.name)) return null;

        const isFocused = state.index === index;

        const onPress = () => {
          if (label === "More") {
            setShowMoreMenus((prev) => !prev);
            return;
          }

          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        // Find the corresponding tab from the tabs array
        const tab = tabs.find((tab) => tab.title === label);

        if (!tab) return null;

        return (
          <TouchableOpacity
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.buttonContainer}
            key={route.key}
          >
            <NavIconContainer
              SvgIcon={<tab.icon width={24} height={24} />}
              isActive={
                label === "More" ? showMoreMenus : isFocused && !showMoreMenus
              }
              title={label}
              marginBottom={false}
            />
            <Text
              style={[
                styles.label,
                label === "More"
                  ? showMoreMenus
                    ? styles.activeLabel
                    : styles.inactiveLabel
                  : isFocused && !showMoreMenus
                  ? styles.activeLabel
                  : styles.inactiveLabel,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}

      <MoreTabsModal
        isVisible={showMoreMenus}
        onClose={() => setShowMoreMenus(false)}
        onNavigate={(screenName) => router.push(screenName)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tabbar: {
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: Colors.OTHERS.ALASKAN_MIST,
    width: "100%",
  },
  buttonContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  label: {
    fontSize: 12,
    marginTop: 4,
    textTransform: "capitalize",
  },
  activeLabel: {
    fontWeight: "600",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  inactiveLabel: {
    fontWeight: "500",
    color: Colors.BROWN.SIX,
  },
});

export default TabBar;
