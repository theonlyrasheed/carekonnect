import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import NavIconContainer from "@/components/molecules/NavIconContainer";
import { Colors } from "@/constants/Colors";
import { RelativePathString, router } from "expo-router";

interface IProps {
  specialties: { name: string; icon: any; route: string }[];
  patientId?: string;
}

const Specializations = (props: IProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.gridContainer}>
        {props.specialties.map((item, index) => (
          <View key={index} style={styles.itemContainer}>
            <TouchableOpacity
              style={styles.iconWrapper}
              onPress={() =>
                router.push({
                  pathname: item.route as RelativePathString,
                  params: props.patientId
                    ? { patientId: props.patientId }
                    : undefined,
                })
              }
            >
              <NavIconContainer
                isActive
                SvgIcon={<item.icon />}
                title={item.name}
                style={styles.iconContainer}
              />
            </TouchableOpacity>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Specializations;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15,
  },
  iconWrapper: {
    alignItems: "center",
  },
  iconContainer: {
    aspectRatio: 1,
    width: 58,
    height: 58,
    maxWidth: "100%",
    borderRadius: 39,
    backgroundColor: Colors.OTHERS.NATURE_DELIGHT,
  },
  itemContainer: {
    width: "30%",
    borderRadius: 8,
    padding: 12,
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  itemText: {
    fontSize: 12,
    fontWeight: 500,
    textAlign: "center",
  },
});
