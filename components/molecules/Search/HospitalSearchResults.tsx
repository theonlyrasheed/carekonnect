import { StyleSheet, Text, View, FlatList } from "react-native";
import React, { useState } from "react";
import { Colors } from "@/constants/Colors";
import ApplicationRoutes from "@/config/routes";
import HospitalCard from "../Hospital/HospitalCard";
import { RelativePathString } from "expo-router";
import SliderIndicator from "@/components/global/Slider/SliderIndicator";
import { hospitals } from "@/store/hospital";

const HospitalSearchResults = () => {
  const ITEM_WIDTH = 300; // Width of each hospital card
  const SPACING = 16;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
        {
            hospitals?.map((item, i) => {
                return(
                    <HospitalCard
                    key={i}
                    name={item.name}
                    specialties={item.specialties}
                    rating={item.rating}
                    distance={item.distance}
                    isOpen24Hours={item.isOpen24Hours}
                    address={item.address}
                    imageUri={item.imageUri}
                    href={item.href as RelativePathString}
                    />
                )
            })
        }
    </View>
  );
};

export default HospitalSearchResults;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    gap: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  cardContainer: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  }
});
