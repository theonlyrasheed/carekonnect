import { View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import NavIconContainer from "@/components/molecules/NavIconContainer";
import { ISpecialization } from "@/interfaces/doctors";
import StethoscopeIcon from "@/assets/icons/Stethoscope";
import { isTablet } from "@/utils/general";

interface IProps {
  specialties: ISpecialization[];
}

const Specializations = (props: IProps) => {
  const numColumns = isTablet() ? 7 : 4;
  return (
    <FlatList
      data={props.specialties}
      keyExtractor={(item, index) => String(index)}
      renderItem={({ item, index }) => (
        <View style={styles.itemContainer}>
          <View style={styles.iconWrapper}>
            <NavIconContainer
              isActive
              SvgIcon={<StethoscopeIcon />}
              title={item.name}
              style={styles.iconContainer}
            />
          </View>
          <Text style={styles.itemText}>{item.name}</Text>
        </View>
      )}
      numColumns={numColumns}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.columnWrapperStyle}
      ListFooterComponent={<View style={{ height: 20 }} />}
    />
  );
};

export default Specializations;

const styles = StyleSheet.create({
  columnWrapperStyle: {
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
