import { StyleSheet, Text, View } from "react-native";
import React from "react";
import HospitalCard from "@/components/molecules/Hospital/HospitalCard";
import ApplicationRoutes from "@/config/routes";
import { RelativePathString } from "expo-router";
import HospitalStats from "@/components/molecules/Hospital/HospitalStats";
import HospitalProfileTabs from "@/components/organisms/Hospital/HospitalProfileTabs";
import { IHospitalProfile } from "@/interfaces/hospital";
import { yearsAgo } from "@/utils/date";
import { IUserReview } from "@/interfaces/general";

const SingleHospitalProfileTemplate = ({
  hospital,
  reviews,
  refetchReviews,
}: {
  hospital: IHospitalProfile;
  reviews: IUserReview[];
  refetchReviews?: () => void;
}) => {
  return (
    hospital && (
      <View style={styles.container}>
        <HospitalCard
          {...{
            name: hospital?.name,
            specialties: hospital?.departments?.slice(0, 3),
            rating: hospital?.rating,
            distance: Number((hospital?.distance / 1000).toFixed(1)),
            isOpen24Hours: hospital?.isAlwaysOpen,
            address: hospital?.address,
            imageUri: { uri: hospital?.thumbnailUrl },
          }}
        />

        <HospitalStats
          yearNum={yearsAgo(hospital?.foundedAt)}
          patientNum={Number(hospital?.patientNumber)}
          reviewNum={Number(hospital?.totalReviews)}
        />

        <HospitalProfileTabs
          hospital={hospital}
          reviews={reviews}
          refetchReviews={refetchReviews}
        />
      </View>
    )
  );
};

export default SingleHospitalProfileTemplate;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    gap: 20,
    paddingBottom: 100,
  },
});
