import { View, StyleSheet, FlatList, Text } from "react-native";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { IDoctorUser } from "@/interfaces/doctors";
import SearchInput from "@/components/global/Inputs/SearchInput";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";
import ExpertsCard from "@/components/molecules/Doctors/ExpertsCard";
import { useQuery } from "@tanstack/react-query";
import {
  fetchAllDoctors,
  fetchSpecializations,
} from "@/services/doctors.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import EmptyFallback from "@/components/global/EmptyFallback";
import Spacer from "@/components/global/Spacer";
import { extractAndJoinValuesByKey, isTablet } from "@/utils/general";
import { RefreshControl } from "react-native";
import { debounce } from "lodash";
import {
  fetchSearchItems,
  fetchTopSpecialist,
} from "@/services/global.service";
import ScreenSection from "@/components/global/ScreenSection";
import HorizontalList from "@/components/organisms/HorizontalList";
import Specializations from "@/components/organisms/Doctors/Specializations";
import { TOP_SPECIALIST_ITEM_WIDTH } from "@/components/organisms/Tabs/Home/TopSpecialists";
import { calculateDistance } from "@/utils/location";
import { useUser } from "@/hooks/useUser";
import { IUser } from "@/interfaces/user-account";

type ISectionItem = {
  id: string;
  content: React.ReactNode;
};

const DoctorsScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { user } = useUser();

  const numColumns = isTablet() ? 4 : 2;

  const {
    data: doctorsData,
    isPending: isLoadingDoctors,
    isError: isDoctorsError,
    error: doctorsError,
    refetch: refetchDoctors,
  } = useQuery({
    queryKey: ["doctors"],
    queryFn: () => fetchAllDoctors({ limit: 8 }),
  });

  const {
    data: topDoctorsData,
    isPending: isLoadingTopDoctors,
    isError: isTopDoctorsError,
    error: topDoctorsError,
    refetch: refetchTopDoctors,
  } = useQuery({
    queryKey: ["top-specialists"],
    queryFn: () => fetchTopSpecialist({ limit: 5 }),
  });

  const {
    data: specializationsData,
    isPending: isLoadingSpecializations,
    isError: isSpecializationsError,
    error: specializationsError,
    refetch: refetchSpecializations,
  } = useQuery({
    queryKey: ["specialties"],
    queryFn: fetchSpecializations,
  });

  const {
    data: searchData,
    isFetching: isSearching,
    isError: isSearchError,
    error: searchError,
    refetch: refetchSearch,
  } = useQuery({
    queryKey: ["search"],
    queryFn: () => fetchSearchItems(searchQuery),
    enabled: false, 
  });

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      if (query.trim()) {
        refetchSearch();
      }
    }, 500),
    []
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
    return () => debouncedSearch.cancel();
  }, [searchQuery, debouncedSearch]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        refetchDoctors(),
        refetchTopDoctors(),
        refetchSpecializations(),
        searchQuery.trim() && refetchSearch(),
      ]);
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setRefreshing(false);
    }
  };

  // Memoize the active data to avoid unnecessary recalculations
  const activeData = useMemo(() => {
    if (searchQuery.trim()) {
      return {
        doctors: searchData?.doctor || [],
        topDoctors: searchData?.doctor?.slice(0, 5) || [],
        specializations: [], // Don't show specializations in search
      };
    }

    return {
      doctors: doctorsData?.doctor || [],
      topDoctors: topDoctorsData?.data || [],
      specializations: specializationsData || [],
    };
  }, [
    searchQuery,
    searchData,
    doctorsData,
    topDoctorsData,
    specializationsData,
  ]);

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  const isLoading =
    isLoadingDoctors ||
    isLoadingTopDoctors ||
    isLoadingSpecializations ||
    (searchQuery && isSearching);
  const isError =
    isDoctorsError ||
    isTopDoctorsError ||
    isSpecializationsError ||
    isSearchError;

  const error =
    doctorsError || topDoctorsError || specializationsError || searchError;

  const renderContent = () => {
    if (isLoading && !refreshing) {
      return <FullScreenLoader hideLoadingText heading="" size="small" />;
    }

    if (isError) {
      return (
        <ErrorFallback
          message={error?.message || "An error occurred"}
          onPress={onRefresh}
        />
      );
    }

    if (searchQuery.trim() && !activeData.doctors.length) {
      return (
        <EmptyFallback
          title={`No doctors found for "${searchQuery}"`}
          message="Try a different search term"
        />
      );
    }

    return (
      <FlatList
        data={getSections()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => item.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListFooterComponent={<Spacer space={50} />}
      />
    );
  };

  const getSections = () => {
    const sections = [];

    // Specializations section (only shown when not searching)
    if (!searchQuery.trim()) {
      sections.push({
        id: "specializations",
        content: (
          <ScreenSection
            sectionTitle="Specializations"
            link={{
              text: "View All",
              href: ApplicationRoutes.DOCTORS.SPECIALIZATIONS,
            }}
            containerStyles={styles.screenSection}
          >
            {!isLoading && !activeData.specializations.length ? (
              <EmptyFallback title="No specializations available" />
            ) : (
              <Specializations
                specialties={activeData.specializations.slice(0, 8)}
              />
            )}
          </ScreenSection>
        ),
      });
    }

    // Top Doctors section
    sections.push({
      id: "top-specialists",
      content: (
        <ScreenSection
          sectionTitle={activeData.topDoctors.length ? "Top Specialists" : ""}
          link={{
            text: activeData.topDoctors.length ? "View All" : "",
            href: ApplicationRoutes.DOCTORS.ALL_DOCTORS,
          }}
          containerStyles={styles.screenSection}
        >
          {!activeData.topDoctors.length && !isLoading ? (
            <EmptyFallback message="No top specialists available" />
          ) : (
            <HorizontalList
              data={activeData.topDoctors}
              renderItem={({ item }) => (
                <ExpertsCard
                  imageUri={item?.doctorDetails?.avatarUrl || ""}
                  name={`${item.firstName} ${item.lastName}`}
                  specialization={
                    extractAndJoinValuesByKey(
                      item?.doctorDetails?.specializations,
                      "name"
                    ) || "Doctor"
                  }
                  starRating={item?.doctorDetails?.rating || 0}
                  distance={1.5}
                  href={`${ApplicationRoutes.DOCTORS.INDEX}/${item.id}`}
                  containerStyles={{
                    width: TOP_SPECIALIST_ITEM_WIDTH,
                  }}
                />
              )}
              itemWidth={130}
              spacing={10}
            />
          )}
        </ScreenSection>
      ),
    });

    // All Doctors section
    sections.push({
      id: "all-doctors",
      content: (
        <ScreenSection
          sectionTitle="All Doctors"
          link={{
            text: "View All",
            href: ApplicationRoutes.DOCTORS.ALL_DOCTORS,
          }}
          containerStyles={styles.screenSection}
        >
          {!activeData.doctors.length && !isLoading ? (
            <EmptyFallback title="No doctors available" />
          ) : (
            <FlatList
              data={activeData.doctors}
              numColumns={numColumns}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.cardContainer}>
                  <ExpertsCard
                    imageUri={item.doctorDetails?.avatarUrl || ""}
                    name={`${item.firstName} ${item.lastName}`}
                    specialization={
                      extractAndJoinValuesByKey(
                        item?.doctorDetails?.specializations,
                        "name"
                      ) || "Doctor"
                    }
                    starRating={item.doctorDetails?.rating || 0}
                    distance={calculateDistance(user as IUser, item)}
                    href={`${ApplicationRoutes.DOCTORS.INDEX}/${item.id}`}
                  />
                </View>
              )}
              contentContainerStyle={styles.gridContainer}
              scrollEnabled={false}
            />
          )}
        </ScreenSection>
      ),
    });

    return sections;
  };

  // In your main component return:
  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <Spacer space={30} />
          <SearchInput
            wrapperStyle={
              isTablet()
                ? { ...styles.searchInput, ...styles.tabletSearchInput }
                : styles.searchInput
            }
            placeholder="Search for Doctors"
            onChange={handleSearchChange}
            value={searchQuery}
          />
        </View>
        {renderContent()}
      </View>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: isTablet() ? 16 : 8,
    gap: 8,
  },
  cardContainer: {
    width: isTablet() ? "25%" : "50%",
    paddingHorizontal: isTablet() ? 12 : 8,
    marginBottom: 16,
  },
  searchContainer: {
    paddingHorizontal: 20,
  },
  searchInput: {
    marginBottom: 20,
  },
  tabletSearchInput: {
    maxWidth: 500,
    alignSelf: "center",
    marginBottom: 30,
  },
  screenSection: {
    marginBottom: 40,
    paddingHorizontal: 15,
  },
});

export default DoctorsScreen;
