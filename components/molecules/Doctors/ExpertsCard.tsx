import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageSourcePropType,
  Pressable,
} from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Float } from "react-native/Libraries/Types/CodegenTypes";
import { Href, RelativePathString, router } from "expo-router";
import InitialsAvatar from "@/components/global/InitialsAvatar";

export interface DoctorCardProps {
  imageSource?: ImageSourcePropType;
  imageUri?: string;
  name: string;
  specialization: string;
  distance: Float | number;
  starRating: Float | number;
  containerStyles?: object;
  href: RelativePathString | Href;
  leftRatingAndDistance?: boolean;
  useSquareImage?: boolean;
  onGoToRoute?: () => void;
}

const ExpertsCard = ({
  imageSource,
  name,
  specialization,
  distance,
  starRating,
  containerStyles,
  href,
  imageUri,
  leftRatingAndDistance,
  useSquareImage = false,
  onGoToRoute,
}: DoctorCardProps) => {
  const getImageSrc = () => {
    if (imageSource) {
      return imageSource;
    }
    if (imageUri) {
      return { uri: imageUri };
    }
  };
  const source = getImageSrc();

  return (
    <Pressable
      style={[
        styles.container,
        containerStyles,
        useSquareImage && styles.squareImageContainer,
      ]}
      onPress={() => {
        if (onGoToRoute) {
          onGoToRoute();
        } else {
          router.push(href);
        }
      }}
    >
      {source ? (
        <Image
          source={source}
          style={[styles.image, useSquareImage && styles.squareImage]}
        />
      ) : (
        <InitialsAvatar
          firstName={name?.split(" ")?.[0]}
          lastName={name?.split(" ")?.[1]}
          size={useSquareImage ? 100 : 74}
          rounded={!useSquareImage}
          square={useSquareImage}
        />
      )}

      <View style={styles.infoContainer}>
        <View style={styles.nameAndSpecialtyContainer}>
          <Text style={styles.doctorName}>{name}</Text>
          <Text
            style={[
              styles.specialty,
              useSquareImage && {
                alignSelf: "flex-start",
              },
            ]}
          >
            {specialization}
          </Text>
        </View>

        <View
          style={[
            styles.ratingAndDistanceContainer,
            leftRatingAndDistance && {
              justifyContent: "flex-start",
            },
          ]}
        >
          <View style={styles.iconAndFigureContainer}>
            <Entypo name="star" size={12} color={Colors.GREEN.ELEVEN} />
            <Text style={styles.distanceAndRatingText}>{starRating}</Text>
          </View>

          <View style={styles.iconAndFigureContainer}>
            <MaterialIcons
              name="location-pin"
              size={12}
              color={Colors.GREEN.ELEVEN}
            />
            <Text style={styles.distanceAndRatingText}>{distance}KM</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ExpertsCard;

const styles = StyleSheet.create({
  container: {
    minWidth: 130,
    // height: 165,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 6,
    gap: 10,
    alignItems: "center",
  },
  squareImageContainer: {
    height: "auto",
    paddingHorizontal: 5,
    paddingVertical: 5,
    paddingBottom: 10,
  },
  image: {
    width: 74,
    height: 74,
    borderRadius: 50,
  },
  squareImage: {
    borderRadius: 0,
    width: "100%",
    height: 100,
    objectFit: "cover",
    borderTopEndRadius: 8,
    borderTopStartRadius: 8,
  },
  infoContainer: {
    gap: 8,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  nameAndSpecialtyContainer: {
    gap: 4,
    alignItems: "center",
  },
  doctorName: {
    // ...TextStyles.BODY.SM,
    fontSize: 14,
    fontFamily: "Roboto-Regular",
    color: Colors.light.text,
    fontWeight: "700",
  },
  specialty: {
    ...TextStyles.BODY.SM,
    fontSize: 10,
    color: Colors.GREEN.ELEVEN,
  },
  ratingAndDistanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  iconAndFigureContainer: {
    gap: 2,
    height: 14,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  distanceAndRatingText: {
    ...TextStyles.BODY.SM,
    fontSize: 10,
  },
});
