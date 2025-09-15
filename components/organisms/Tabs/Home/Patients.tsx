import { StyleSheet, Text, View, Dimensions, FlatList } from "react-native";
import React, { useState, useEffect } from "react";
import ScreenSection from "@/components/global/ScreenSection";
import ExpertsCard from "@/components/molecules/Doctors/ExpertsCard";
import { doctors } from "@/store/screens/home/doctors";
import { Colors } from "@/constants/Colors";
import SliderIndicator from "@/components/global/Slider/SliderIndicator";
import EmptyFallback from "@/components/global/EmptyFallback";
import {
  extractAndJoinValuesByKey,
  isTablet,
  maxItemsToShowFromArray,
} from "@/utils/general";
import ApplicationRoutes, { APP_ROUTES } from "@/config/routes";
import GroupExpertCardSkeleton from "@/components/global/Loader/Skeletons/ExpertCardSkeleton";
import { useQuery } from "@tanstack/react-query";
import { IDoctorUser } from "@/interfaces/doctors";
import { fetchTopSpecialist } from "@/services/global.service";
import { calculateDistance } from "@/utils/location";
import useAuthStore from "@/store/zustand/auth.zustand";
import { IUser } from "@/interfaces/user-account";
import { IPatient } from "@/interfaces/patient";
import { fetchAllPatientsForASpecificDoctor } from "@/services/patients.service";

export const TOP_SPECIALIST_ITEM_WIDTH = isTablet() ? 160 : 130;
const SPACING = 10;

const Patients = () => {
  const user = useAuthStore((state) => state.currentUser);

  const [activeIndex, setActiveIndex] = useState(0);

  const result = useQuery({
    queryKey: ["patients-for-doctor"],
    queryFn: () =>
      fetchAllPatientsForASpecificDoctor({
        limit: 8,
      }),
  });

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (TOP_SPECIALIST_ITEM_WIDTH + SPACING));
    setActiveIndex(index);
  };

  const render = ({ item, index }: { item: IPatient; index: number }) => {
    if (!item || !item?.id) return null;

    return (
      <ExpertsCard
        key={index + item.id}
        imageUri={item.profile?.avatarUrl || ""}
        name={`${item.firstName} ${item.lastName}`}
        specialization={"Patient"}
        starRating={item?.profile?.rating || 0}
        distance={calculateDistance(user as IUser, item)}
        href={{
          pathname: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
          params: { id: item.id },
        }}
        containerStyles={styles.cardContainer}
      />
    );
  };

  return (
    <ScreenSection
      sectionTitle={result?.data ? "Patients" : ""}
      link={{
        text: result?.data ? "View All" : "",
        href: APP_ROUTES.PATIENTS.ALL_PATIENTS,
      }}
    >
      <View style={{ alignItems: "flex-start" }}>
        {result?.isLoading ? (
          <GroupExpertCardSkeleton />
        ) : result?.data && result.data.length > 0 ? (
          <>
            <FlatList
              data={maxItemsToShowFromArray(result?.data || [], 8)}
              horizontal
              pagingEnabled
              snapToInterval={TOP_SPECIALIST_ITEM_WIDTH + SPACING}
              decelerationRate="fast"
              contentContainerStyle={styles.contentContainerStyle}
              renderItem={render}
              keyExtractor={(item, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              onScroll={handleScroll}
            />

            {result.data.length > 4 && (
              <SliderIndicator
                sliderItems={maxItemsToShowFromArray(result?.data || [], 8)}
                activeIndex={activeIndex}
                wrapperStyle={{
                  alignSelf: "center",
                }}
              />
            )}
          </>
        ) : (
          <EmptyFallback
            title="No Patients Found"
            message="You don't have any patients assigned to you yet."
            iconName="users"
          />
        )}
      </View>
    </ScreenSection>
  );
};

export default Patients;

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingHorizontal: SPACING / 2,
    gap: 10,
    // flex: 1,
  },
  cardContainer: {
    width: TOP_SPECIALIST_ITEM_WIDTH,
    marginHorizontal: SPACING / 2,
  },
  dotContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    width: 96,
    height: 24,
    backgroundColor: Colors.OTHERS.BILLABONG,
    paddingHorizontal: 12,
    gap: 8,
    borderRadius: 100,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 50,
    backgroundColor: "#446832",
    opacity: 0.3,
  },
  activeDot: {
    width: 8,
    height: 8,
    backgroundColor: "#446832",
    opacity: 1,
  },
});
