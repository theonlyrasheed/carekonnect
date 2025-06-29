import { View, StyleSheet, StyleProp, ViewStyle, Text } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";

interface NavIconContainerProps {
  SvgIcon: React.ReactNode;
  isActive: boolean;
  title?: string;
  style?: StyleProp<ViewStyle>;
  count?: number;
  marginBottom?: boolean;
}

const NavIconContainer = ({
  marginBottom = true,
  ...props
}: NavIconContainerProps) => {
  return (
    <View
      style={[
        styles.container,
        props.isActive && styles.active,
        props.style,
        {
          marginBottom: marginBottom ? 25 : 0,
        },
      ]}
    >
      <View style={styles.iconContainer}>
        {props.SvgIcon}
        {props.count ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {props.count > 9 ? "9⁺" : props.count}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default NavIconContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    minHeight: 30,
    marginTop: 10,
    // marginBottom: 25,
  },
  active: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    borderRadius: 25,
    padding: 3,
    aspectRatio: "4/2",
  },
  accountStyle: {
    aspectRatio: 1,
  },
  iconContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -15,
    right: -8,
    backgroundColor: Colors.RED.SEVEN,
    borderRadius: 10,
    paddingHorizontal: 4,
    paddingVertical: 2,
    minWidth: 16,
    minHeight: 16,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
});
