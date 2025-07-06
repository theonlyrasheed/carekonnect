import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React from "react";
import NavIconContainer from "@/components/molecules/NavIconContainer";
import { ISpecialization } from "@/interfaces/doctors";
import StethoscopeIcon from "@/assets/icons/Stethoscope";
import { isTablet } from "@/utils/general";

interface IProps {
  specialties: { name: string; icon: any; route: string }[];
}

const Specializations = (props: IProps) => {
  const numColumns = isTablet() ? 7 : 4;
  return (
    <View style={styles.container}>
      <View style={styles.gridContainer}>
        {props.specialties.map((item, index) => (
          <View key={index} style={styles.itemContainer}>
            <TouchableOpacity style={styles.iconWrapper}>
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
      <View style={{ height: 20 }} />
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
  },
  iconWrapper: {
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: 8,
    aspectRatio: 1,
    width: 58,
    height: 58,
    maxWidth: "100%",
    borderRadius: 39,
  },
  itemContainer: {
    marginBottom: 20,
    width: isTablet() ? "14%" : "25%",
  },
  itemText: {
    fontSize: 12,
    fontWeight: 500,
    textAlign: "center",
  },
});
