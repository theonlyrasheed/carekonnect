import {
  StyleSheet,
  View,
  ViewStyle,
  FlatList,
  RefreshControl,
} from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import SearchInput from "@/components/global/Inputs/SearchInput";
import ExpertsCard from "@/components/molecules/Doctors/ExpertsCard";
import ApplicationRoutes from "@/config/routes";
import { RelativePathString, router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchPharmacies } from "@/services/pharmacies.service";
import ErrorFallback from "@/components/global/ErrorFallback";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";
import { IPharmacy } from "@/interfaces/pharmacy";
import { fetchSearchItems } from "@/services/global.service";
import { debounce } from "lodash";
import { calculateDistance } from "@/utils/location";
import { useUser } from "@/hooks/useUser";
import { IUser } from "@/interfaces/user-account";
import { isTablet } from "@/utils/general";
import Spacer from "@/components/global/Spacer";

interface Props {
  wrapperStyle?: ViewStyle;
  showSearch?: boolean;
  searchQuery?: string;
  onSearchQueryChange?: (text: string) => void;
  dataSource?: "all" | "search" | "both";
  layout?: "horizontal" | "vertical";
  numColumns?: number;
  isAll?: boolean;
}

const SPACING = 10;
const TOP_SPECIALIST_ITEM_WIDTH = 130;

const PharmaciesAndSearch = ({
  wrapperStyle,
  showSearch = true,
  searchQuery = "",
  onSearchQueryChange,
  dataSource = "both",
  layout = "vertical",
  numColumns: propNumColumns,
  isAll,
}: Props) => {
  const [refreshing, setRefreshing] = useState(false);

  const { user } = useUser();

  const numColumns = useMemo(() => {
    if (propNumColumns) return propNumColumns;
    return layout === "horizontal" ? 1 : isTablet() ? 4 : 2;
  }, [layout, propNumColumns]);

  const pharmacies = useQuery({
    queryKey: isAll
      ? ["search-all", { limit: 10 }]
      : ["pharmacies", { limit: 10 }],
    queryFn: () => fetchPharmacies(20),
    enabled: dataSource !== "search",
  });

  const {
    data: searchData,
    isFetching: isSearching,
    isError: isSearchError,
    error: searchError,
    refetch: refetchSearch,
  } = useQuery({
    queryKey: ["search", searchQuery],
    queryFn: () => fetchSearchItems(searchQuery),
    enabled: dataSource !== "all" && !!searchQuery.trim(),
  });

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      if (query.trim()) {
        refetchSearch();
      }
    }, 500),
    [searchQuery],
  );

  const handleSearchChange = (text: string) => {
    onSearchQueryChange?.(text);
    if (dataSource !== "all") {
      debouncedSearch(text);
    }
  };

  const activeData = useMemo(() => {
    if (dataSource === "search") {
      return searchData?.pharmacy || [];
    }
    if (dataSource === "all") {
      return pharmacies?.data?.data || [];
    }
    // "both" case
    return searchQuery.trim()
      ? searchData?.pharmacy || []
      : pharmacies?.data?.data || [];
  }, [dataSource, searchQuery, searchData, pharmacies?.data]);

  const isLoading =
    (dataSource !== "search" && pharmacies.isPending) ||
    (dataSource !== "all" && searchQuery.trim() && isSearching);

  const isError =
    (dataSource !== "search" && pharmacies.isError) ||
    (dataSource !== "all" && isSearchError);

  const error = pharmacies.error || searchError;

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const promises = [];
      if (dataSource !== "search") promises.push(pharmacies.refetch());
      if (dataSource !== "all" && searchQuery.trim()) {
        promises.push(refetchSearch());
      }

      await Promise.all(promises);
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const goToPharmacyDetailsPage = (
    pharmacyId: string,
    pharmacyName: string,
  ) => {
    router.push({
      pathname: ApplicationRoutes.PHARMACIES.PHARMACY_DETAILS,
      params: {
        id: pharmacyId,
        title: pharmacyName,
      },
    });
  };

  const location = (lat: number, long: number) => {
    return {
      location: {
        lat,
        long,
      },
    };
  };

  const ListEmptyComponent = useMemo(() => {
    if (isLoading && !refreshing) {
      return <FullScreenLoader heading="" hideLoadingText size="small" />;
    }

    if (isError) {
      return (
        <ErrorFallback
          message={error?.message || "Failed to load Pharmacies"}
          onPress={onRefresh}
        />
      );
    }

    if (!activeData?.length) {
      return (
        <EmptyFallback
          title={
            dataSource !== "search" || !searchQuery
              ? "No Pharmacies Available"
              : `No Pharmacies Found for "${searchQuery}"`
          }
          message={
            dataSource !== "search"
              ? "We couldn't find any pharmacies at the moment. Try searching again or check back later."
              : "Try a different search term"
          }
        />
      );
    }

    return null;
  }, [
    isLoading,
    isError,
    activeData,
    refreshing,
    error,
    dataSource,
    searchQuery,
  ]);

  const renderItem = ({ item }: { item: IPharmacy }) => (
    <View
      style={
        layout === "horizontal" ? styles.horizontalItem : styles.verticalItem
      }
    >
      <ExpertsCard
        imageUri={item.avatarurl || ""}
        name={item.name}
        specialization={"Pharmacy"}
        distance={calculateDistance(
          user as IUser,
          location(item.latitude || 0, item.longitude || 0),
        )}
        starRating={Number(item?.rating)}
        href={
          ApplicationRoutes.PRESCRIPTIONS.PHARMACY_DRUGS as RelativePathString
        }
        onGoToRoute={() => goToPharmacyDetailsPage(item.id, item.name)}
        containerStyles={
          layout === "horizontal" ? styles.horizontalCard : styles.verticalCard
        }
      />
    </View>
  );

  return (
    <View style={[styles.container, wrapperStyle]}>
      {showSearch && (
        <SearchInput
          placeholder="Search for Pharmacies"
          onChange={handleSearchChange}
          value={searchQuery}
          wrapperStyle={
            isTablet()
              ? { ...styles.searchInput, ...styles.tabletSearchInput }
              : styles.searchInput
          }
        />
      )}
      {layout === "horizontal" ? (
        <FlatList
          data={activeData}
          renderItem={renderItem}
          horizontal
          snapToInterval={TOP_SPECIALIST_ITEM_WIDTH + SPACING}
          decelerationRate="fast"
          pagingEnabled
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
          ListEmptyComponent={ListEmptyComponent}
          ListFooterComponent={<Spacer space={20} />}
        />
      ) : (
        <FlatList
          data={activeData}
          renderItem={renderItem}
          numColumns={numColumns}
          key={`vertical-${numColumns}`}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.verticalContent}
          ListEmptyComponent={ListEmptyComponent}
          ListFooterComponent={<Spacer space={20} />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

export default PharmaciesAndSearch;

const styles = StyleSheet.create({
  container: {},
  searchInput: {
    marginBottom: 20,
  },
  tabletSearchInput: {
    maxWidth: 500,
    alignSelf: "center",
    marginBottom: 30,
  },
  pharmaciesContainer: {
    flexDirection: "row",
    gap: 20,
    width: "100%",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  verticalContent: {
    paddingHorizontal: isTablet() ? 16 : 8,
  },
  verticalItem: {
    width: isTablet() ? "25%" : "50%",
    paddingHorizontal: isTablet() ? 12 : 8,
    marginBottom: 16,
  },
  horizontalContent: {
    paddingHorizontal: SPACING / 2,
  },
  horizontalItem: {
    marginHorizontal: SPACING / 2,
    width: TOP_SPECIALIST_ITEM_WIDTH,
  },
  horizontalCard: {
    flex: 1,
  },
  verticalCard: {
    flex: 1,
  },
});
