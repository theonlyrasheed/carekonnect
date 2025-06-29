import { ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import React from "react";
import StethoscopeIcon from "@/assets/icons/Stethoscope";
import NavIconContainer from "@/components/molecules/NavIconContainer";
import { Image } from "expo-image";
import { Colors } from "@/constants/Colors";

const Department = ({
  name,
  iconUrl,
}: {
  name: string;
  iconUrl?: ImageSourcePropType;
}) => {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.iconWrapper}>
        {!iconUrl ? (
          <NavIconContainer
            isActive
            SvgIcon={<StethoscopeIcon />}
            title={name}
            style={styles.iconContainer}
          />
        ) : (
          <View style={styles.imgContainer}>
            <Image source={iconUrl} style={styles.iconContainer} />
          </View>
        )}
      </View>
      <Text style={styles.itemText}>{name}</Text>
    </View>
  );
};

export default Department;

const styles = StyleSheet.create({
  iconWrapper: {
    alignItems: "center",
  },
  imgContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 58,
    height: 58,
    borderRadius: 39,
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  iconContainer: {
    width: 25,
    height: 25,
  },
  itemContainer: {
    flex: 1 / 5,
    marginBottom: 20,
    paddingHorizontal: 4,
    minWidth: 100,
    maxWidth: 110,
  },
  itemText: {
    fontSize: 12,
    fontWeight: 500,
    textAlign: "center",
  },
});
