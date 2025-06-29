import { StyleSheet, Text, View, Image, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Float } from "react-native/Libraries/Types/CodegenTypes";
import InitialsAvatar from "@/components/global/InitialsAvatar";

export interface Props {
  imageUri: string;
  firstName: string;
  lastName: string;
  specialization: string;
  distance: Float | number | string;
  starRating: Float | number;
  wrapperViewStyle?: ViewStyle;
}

const DoctorsCardHorizontal = ({
  imageUri,
  firstName,
  lastName,
  specialization,
  distance,
  starRating,
  wrapperViewStyle,
}: Props) => {
  return (
    <View style={[styles.container, wrapperViewStyle]}>
      {imageUri ? (
        <Image
          source={{
            uri: imageUri,
          }}
          style={styles.image}
        />
      ) : (
        <InitialsAvatar firstName={firstName} lastName={lastName} />
      )}

      <View style={styles.infoContainer}>
        <View style={styles.nameAndSpecialtyContainer}>
          <Text style={styles.doctorName}>{`${firstName} ${lastName}`}</Text>
          {specialization ? <View style={styles.specialtyContainer}>
            <Text style={styles.specialty}>
              {specialization || "Specialty N/A"}
            </Text>
          </View>: null}
        </View>

        <View style={styles.ratingAndDistanceContainer}>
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
            <Text style={styles.distanceAndRatingText}>
              {distance}km from you
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default DoctorsCardHorizontal;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 20,
    gap: 10,
    alignItems: "center",
  },
  image: {
    width: 74,
    height: 74,
    borderRadius: 50,
  },
  infoContainer: {
    gap: 8,
  },
  nameAndSpecialtyContainer: {
    gap: 4,
  },
  doctorName: {
    ...TextStyles.BODY.SM,
    fontWeight: "700",
  },
  specialtyContainer: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 8,
    backgroundColor: Colors.OTHERS.CREME_DE_MENTHE,
    alignSelf: "flex-start",
  },
  specialty: {
    ...TextStyles.BODY.SM,
    fontSize: 12,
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
