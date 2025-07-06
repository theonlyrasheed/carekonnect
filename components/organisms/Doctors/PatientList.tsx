import { StyleSheet, View, FlatList, RefreshControl } from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import ExpertsCard from "@/components/molecules/Doctors/ExpertsCard";
import { extractAndJoinValuesByKey } from "@/utils/general";
import ApplicationRoutes, { APP_ROUTES } from "@/config/routes";
import { useQuery } from "@tanstack/react-query";
import { fetchSearchItems } from "@/services/global.service";
import { calculateDistance } from "@/utils/location";
import useAuthStore from "@/store/zustand/auth.zustand";
import ErrorFallback from "@/components/global/ErrorFallback";
import EmptyFallback from "@/components/global/EmptyFallback";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import Spacer from "@/components/global/Spacer";
import { debounce } from "lodash";
import SearchInput from "@/components/global/Inputs/SearchInput";
import { isTablet } from "@/utils/general";
import { IDoctorUser } from "@/interfaces/doctors";
import { TOP_SPECIALIST_ITEM_WIDTH } from "../Tabs/Home/TopSpecialists";
import { IUser } from "@/interfaces/user-account";
import { useFocusEffect } from "expo-router";
import { IPatient } from "@/interfaces/patient";
import { fetchAllPatientsForASpecificDoctor } from "@/services/patients.service";

interface PatientListProps {
  layout?: "horizontal" | "vertical";
  searchQuery?: string;
  onSearchQueryChange?: (text: string) => void;
  showSearch?: boolean;
  numColumns?: number;
  dataSource?: "all" | "search" | "both";
  limit?: number;
  isAll?: boolean;
}

const SPACING = 10;

const PatientsList = ({
  layout = "vertical",
  searchQuery = "",
  onSearchQueryChange,
  showSearch = true,
  numColumns: propNumColumns,
  dataSource = "both",
  limit,
  isAll,
}: PatientListProps) => {
  const user = useAuthStore((state) => state.currentUser);
  const [refreshing, setRefreshing] = useState(false);

  // Calculate numColumns based on props and device
  const numColumns = useMemo(() => {
    if (propNumColumns) return propNumColumns;
    return layout === "horizontal" ? 1 : isTablet() ? 4 : 2;
  }, [layout, propNumColumns]);

  // Fetch all doctors (only if needed based on dataSource)
  const result = useQuery({
    queryKey: isAll ? ["search-all"] : ["patients"],
    queryFn: () =>
      fetchAllPatientsForASpecificDoctor({
        limit: limit || 50,
      }),
    enabled: dataSource !== "search",
  });

  console.log("Patients Data:", result?.data);

  // Fetch search results (only if needed based on dataSource and query)
  // const {
  //   data: searchData,
  //   isFetching: isSearching,
  //   isError: isSearchError,
  //   error: searchError,
  //   refetch: refetchSearch,
  // } = useQuery({
  //   queryKey: ["search", searchQuery],
  //   queryFn: () => fetchSearchItems(searchQuery),
  //   enabled: dataSource !== "all" && !!searchQuery.trim(),
  // });

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      if (query.trim() && dataSource !== "all") {
        // refetchSearch();
      }
    }, 500),
    [dataSource]
  );

  const handleSearchChange = (text: string) => {
    onSearchQueryChange?.(text);
    if (dataSource !== "all") {
      debouncedSearch(text);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      // const promises = [];
      // if (dataSource !== "search") promises.push(result.refetch());
      // if (dataSource !== "all" && searchQuery.trim()) {
      //   promises.push(refetchSearch());
      // }

      // await Promise.all(promises);

      if (dataSource !== "search") {
        await result.refetch();
      }
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (dataSource !== "search") {
        result.refetch();
      }
    }, [result.refetch])
  );

  // data to show based on dataSource
  // const activeData = useMemo(() => {
  //   if (dataSource === "search") {
  //     return searchData?.doctor || [];
  //   }
  //   if (dataSource === "all") {
  //     return doctorsData?.doctor || [];
  //   }
  //   // "both" case
  //   return searchQuery.trim()
  //     ? searchData?.doctor || []
  //     : doctorsData?.doctor || [];
  // }, [dataSource, searchQuery, searchData, doctorsData]);

  const isLoading = dataSource !== "search" && result.isPending;

  const isError = dataSource !== "search" && result.isError;
  //  ||
  // (dataSource !== "all" && isSearchError);

  const error = result?.error;

  const ListEmptyComponent = useMemo(() => {
    if (isLoading && !refreshing) {
      return <FullScreenLoader heading="" hideLoadingText size="small" />;
    }

    if (isError) {
      return (
        <ErrorFallback
          message={error?.message || "Failed to load Doctors"}
          onPress={onRefresh}
        />
      );
    }

    if (!result.data?.length) {
      return (
        <EmptyFallback
          title={
            dataSource !== "search" || !searchQuery
              ? "No Patients Available"
              : `No Patients Found for "${searchQuery}"`
          }
          message={
            dataSource !== "search"
              ? "We couldn't find any Patients at the moment. Try searching again or check back later."
              : "Try a different search term"
          }
        />
      );
    }

    return null;
  }, [
    isLoading,
    isError,
    result?.data,
    refreshing,
    error,
    dataSource,
    searchQuery,
  ]);

  const renderDoctorItem = ({ item }: { item: IDoctorUser }) => (
    <View
      style={
        layout === "horizontal" ? styles.horizontalItem : styles.verticalItem
      }
    >
      <ExpertsCard
        imageUri={item.doctorDetails?.avatarUrl || ""}
        name={`${item.firstName} ${item.lastName}`}
        specialization={"Patient"}
        starRating={item.doctorDetails?.rating || 0}
        distance={calculateDistance(user as IUser, item)}
        href={{
          pathname: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
          params: { id: item.id },
        }}
        containerStyles={
          layout === "horizontal" ? styles.horizontalCard : styles.verticalCard
        }
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {showSearch && dataSource !== "all" && (
        <View style={styles.searchContainer}>
          <SearchInput
            placeholder="Search for doctors..."
            onChange={handleSearchChange}
            value={searchQuery}
            wrapperStyle={styles.searchInput}
          />
          <Spacer space={16} />
        </View>
      )}
      {layout === "horizontal" ? (
        <FlatList
          data={result.data as IPatient[]}
          horizontal
          pagingEnabled
          snapToInterval={TOP_SPECIALIST_ITEM_WIDTH + SPACING}
          decelerationRate="fast"
          renderItem={renderDoctorItem}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
          ListEmptyComponent={ListEmptyComponent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListFooterComponent={<Spacer space={20} />}
        />
      ) : (
        <FlatList
          data={result.data as IPatient[]}
          numColumns={numColumns}
          key={`vertical-${numColumns}`}
          renderItem={renderDoctorItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.verticalContent}
          ListEmptyComponent={ListEmptyComponent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListFooterComponent={<Spacer space={20} />}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={10}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  searchContainer: {
    paddingHorizontal: 16,
  },
  searchInput: {
    marginBottom: 0,
  },
  // Horizontal layout styles
  horizontalContent: {
    paddingHorizontal: SPACING / 2,
    gap: 10,
  },
  horizontalItem: {
    marginHorizontal: SPACING / 2,
    width: TOP_SPECIALIST_ITEM_WIDTH,
  },
  horizontalCard: {
    flex: 1,
  },
  // Vertical layout styles
  verticalContent: {
    paddingHorizontal: isTablet() ? 16 : 8,
    gap: 10,
  },
  verticalItem: {
    width: isTablet() ? "25%" : "50%",
    paddingHorizontal: isTablet() ? 12 : 8,
    marginBottom: 16,
  },
  verticalCard: {
    flex: 1,
  },
});

export default PatientsList;
