import { StyleSheet, Text, ScrollView } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SingleHospitalProfileTemplate from "@/components/templates/Hospital/SingleHospital";
import { useLocalSearchParams } from "expo-router";
import { fetchHospitalById } from "@/services/hospital.service";
import { useQuery } from "@tanstack/react-query";
import { isError } from "react-query/types/core/utils";
import { IHospitalProfile } from "@/interfaces/hospital";
import { useNavigation } from "expo-router";
import { truncateString } from "@/utils/util";
import { fetchReviews } from "@/services/reviews.service";
import { IUserReview } from "@/interfaces/general";
import Spacer from "@/components/global/Spacer";

const SingleHospitalProfile = () => {
  const { hospitalId } = useLocalSearchParams();
  const navigation = useNavigation();

  const result = useQuery({
    queryKey: ["hospital", hospitalId],
    queryFn: () => fetchHospitalById(hospitalId as string),
  });

  const reviewsResult = useQuery({
    queryKey: ["hospital-reviews", hospitalId],
    queryFn: () => fetchReviews(result?.data?.userId as string),
    enabled: !!result?.data?.userId,
  });

  if (!result?.isFetching && !result?.isError) {
    // console.log("hospital data: ", result?.data)

    // set screen header title to hospital's name
    navigation.setOptions({
      title:
        truncateString(result?.data?.name as string, 26) || "Hospital Profile",
    });
  }

  // if(!reviewsResult?.isFetching && !reviewsResult?.isError) {
  //   console.log("reviews data: ", reviewsResult?.data)
  // }

  // if(!reviewsResult?.isFetching && !reviewsResult?.isError) {
  //   console.log("reviews data: ", reviewsResult?.data)
  // }

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView>
        <Spacer space={20} />
        <SingleHospitalProfileTemplate
          hospital={result?.data as IHospitalProfile}
          reviews={reviewsResult?.data as IUserReview[]}
          refetchReviews={reviewsResult?.refetch}
        />
      </ScrollView>
    </CustomSafeArea>
  );
};

export default SingleHospitalProfile;

const styles = StyleSheet.create({});
