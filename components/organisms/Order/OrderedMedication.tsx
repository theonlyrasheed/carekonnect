import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Pressable,
} from "react-native";
import React from "react";
import { ImageSourcePropType } from "react-native";
import { Float } from "react-native/Libraries/Types/CodegenTypes";
import StarRatingAndDistance from "@/components/global/StarRatingAndDistance";
import ItemQuantityControllerButtons from "@/components/molecules/Cart/ItemQuantityControllerButtons";
import { useState } from "react";
import TextStyles from "@/constants/TextStyles";
import { Colors } from "@/constants/Colors";

interface Props {
  imageSource: ImageSourcePropType;
  drugName: string;
  dosage?: string;
  price: number;
  starRating?: Float | number;
  distance?: Float | number;
}
const OrderedMedication = ({
  imageSource,
  drugName,
  dosage,
  price,
  starRating,
  distance,
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <View style={styles.imageBackground}>
          <Image source={imageSource} style={styles.image} />
        </View>
      </View>

      <View style={styles.middleSection}>
        <Text style={styles.drugNameText}>{drugName}</Text>

        {dosage && <Text style={styles.dosageText}>{dosage}</Text>}

        <Text style={styles.priceText}>N {price}</Text>

        <StarRatingAndDistance
          starRating={starRating as number | Float}
          distance={distance as number | Float}
        />
      </View>
    </View>
  );
};

export default OrderedMedication;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 12,
    paddingVertical: 15,
    gap: 40,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
  },
  imageContainer: {
    height: "100%",
  },
  imageBackground: {
    height: 74,
    width: 74,
    borderRadius: "50%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  image: {
    height: "70%",
    width: "60%",
  },
  middleSection: {
    height: "100%",
    gap: 2,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  drugNameText: {
    color: Colors.light.text,
    fontSize: 14,
    fontWeight: "600",
  },
  dosageText: {
    fontSize: 12,
    color: Colors.BROWN.THREE,
  },
  priceText: {
    fontWeight: "500",
    color: Colors.GREEN.ELEVEN,
  },
});
