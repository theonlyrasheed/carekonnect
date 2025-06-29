import { StyleSheet, Text, View, Image, FlatList } from 'react-native'
import React, { useState } from 'react'
import SliderIndicator from '@/components/global/Slider/SliderIndicator';
import { Colors } from '@/constants/Colors';

// const medicines = [
//     {source: require("@/assets/images/prescription/medicine.png")},
//     {source: require("@/assets/images/prescription/medicine.png")},
//     {source: require("@/assets/images/prescription/medicine.png")},
//     {source: require("@/assets/images/prescription/medicine.png")},
// ]

const MedicineSlider = ({
  images
}: {
  images: string[]
}) => {
  const medicines = images?.map(image => {
    return {source: {uri: image}}
  })
    const ITEM_WIDTH = 354;
  const SPACING = 1;

  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
    setActiveIndex(index);
  };

    const render = ({item, index}: {item: {source: any}, index: number}) => (
        <View style={styles.imageContainer}>
            <Image
            source={item.source}
            style={styles.image}
            />
        </View>
    )

  return (
    <View style={{alignItems: 'center', justifyContent: 'flex-start', width: '100%'}}>
        <FlatList
        data={medicines}
        horizontal
        pagingEnabled
        snapToInterval={ITEM_WIDTH + SPACING}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: SPACING / 2 }}
        renderItem={render}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        />

        <SliderIndicator
        sliderItems={medicines}
        activeIndex={activeIndex}
        />
    </View>
  )
}

export default MedicineSlider

const styles = StyleSheet.create({
    imageContainer: {
        height: 279,
        width: 354,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.OTHERS.FALLING_SNOW,
        borderRadius: 12
    },
    image: {
        height: 259,
        width: 194
    }
})