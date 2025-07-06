import { StyleSheet, Text, View, Image, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Float } from "react-native/Libraries/Types/CodegenTypes";
import InitialsAvatar from "@/components/global/InitialsAvatar";
import { IPatient } from "@/interfaces/patient";
import { getAgeFromBirthDate } from "@/utils/date";

export interface Props {
  wrapperViewStyle?: ViewStyle;
  patient: IPatient;
}

const ExpertCardLandscape = ({ patient, wrapperViewStyle }: Props) => {
  return (
    <View style={[styles.container, wrapperViewStyle]}>
      {patient?.profile?.avatarUrl ? (
        <Image
          source={{
            uri: patient?.profile?.avatarUrl,
          }}
          style={styles.image}
        />
      ) : (
        <InitialsAvatar
          firstName={patient?.firstName}
          lastName={patient?.lastName}
        />
      )}

      <View style={styles.infoContainer}>
        <View style={styles.nameAndSpecialtyContainer}>
          <Text
            style={styles.doctorName}
          >{`${patient?.firstName} ${patient?.lastName}`}</Text>
          <View style={styles.specialtyContainer}>
            <Text style={styles.specialty}>{"Patient"}</Text>
          </View>
        </View>

        <View style={styles.ratingAndDistanceContainer}>
          <View style={styles.iconAndFigureContainer}>
            <Text style={styles.distanceAndRatingText}>
              {patient?.gender}, {getAgeFromBirthDate(patient?.dob)} years
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ExpertCardLandscape;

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
    textTransform: "capitalize",
  },
});
