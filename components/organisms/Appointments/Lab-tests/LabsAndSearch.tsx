import { StyleSheet, View, RefreshControl, FlatList } from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import SearchInput from "@/components/global/Inputs/SearchInput";
import ExpertsCard from "@/components/molecules/Doctors/ExpertsCard";
import ApplicationRoutes from "@/config/routes";
import NotFound from "@/components/global/NotFound";
import { useQuery } from "@tanstack/react-query";
import { fetchAllLaboratories } from "@/services/laboratories.service";
import ErrorFallback from "@/components/global/ErrorFallback";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";
import { ViewStyle } from "react-native-size-matters";
import { isTablet } from "@/utils/general";
import { fetchSearchItems } from "@/services/global.service";
import { debounce } from "lodash";
import { calculateDistance } from "@/utils/location";
import { IUser } from "@/interfaces/user-account";
import { useUser } from "@/hooks/useUser";
import { ILaboratory } from "@/interfaces/laboratory";
import { useRouter } from "expo-router";
import Spacer from "@/components/global/Spacer";
import { TOP_SPECIALIST_ITEM_WIDTH } from "../../Tabs/Home/TopSpecialists";

const SPACING = 10;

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
const LabsAndSearch = ({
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
  const router = useRouter();

  const numColumns = useMemo(() => {
    if (propNumColumns) return propNumColumns;
    return layout === "horizontal" ? 1 : isTablet() ? 4 : 2;
  }, [layout, propNumColumns]);

  const laboratories = useQuery({
    queryKey: isAll ? ["search-all"] : ["laboratories"],
    queryFn: fetchAllLaboratories,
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

  // console.log("searchData: ", searchData)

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

  // console.log('laboratories: ', laboratories.data);

  const activeData = useMemo(() => {
    if (dataSource === "search") {
      return searchData?.labs || [];
    }
    if (dataSource === "all") {
      return laboratories?.data?.data || [];
    }
    // "both" case
    return searchQuery.trim()
      ? searchData?.lab || []
      : laboratories?.data?.data || [];
  }, [dataSource, searchQuery, searchData, laboratories?.data]);

  const isLoading =
    (dataSource !== "search" && laboratories.isPending) ||
    (dataSource !== "all" && searchQuery.trim() && isSearching);

  const isError =
    (dataSource !== "search" && laboratories.isError) ||
    (dataSource !== "all" && isSearchError);

  const error = laboratories.error || searchError;

  const goToLabDetailsPage = (labId: string, labName: string) => {
    router.push({
      pathname: ApplicationRoutes.LABS.LAB_DETAILS,
      params: {
        id: labId,
        title: labName,
      },
    });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const promises = [];
      if (dataSource !== "search") promises.push(laboratories.refetch());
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
          message={error?.message || "Failed to load Laboratories"}
          onPress={onRefresh}
        />
      );
    }

    if (!activeData?.length) {
      return (
        <EmptyFallback
          title={
            dataSource !== "search" || !searchQuery
              ? "No Laboratories Available"
              : `No Laboratories Found for "${searchQuery}"`
          }
          message={
            dataSource !== "search"
              ? "We couldn't find any laboratories at the moment. Try searching again or check back later."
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

  const renderItem = ({ item }: { item: ILaboratory }) => {
    return (
      <View
        style={
          layout === "horizontal" ? styles.horizontalItem : styles.verticalItem
        }
      >
        <ExpertsCard
          imageUri={item.avatarurl || ""}
          name={item.name}
          specialization={"Laboratory"}
          distance={calculateDistance(
            user as IUser,
            location(item.latitude || 0, item.longitude || 0),
          )}
          starRating={Number(item?.rating)}
          href={ApplicationRoutes.PRESCRIPTIONS.PHARMACY_DRUGS}
          onGoToRoute={() => goToLabDetailsPage(item.id, item.name)}
          containerStyles={
            layout === "horizontal"
              ? styles.horizontalCard
              : styles.verticalCard
          }
        />
      </View>
    );
  };

  return (
    <View style={[styles.container]}>
      {showSearch && (
        <SearchInput
          placeholder="Search for Labs"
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
          ListEmptyComponent={ListEmptyComponent}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
          ListFooterComponent={<Spacer space={20} />}
        />
      ) : (
        <FlatList
          data={activeData}
          renderItem={renderItem}
          numColumns={numColumns}
          key={`vertical-${numColumns}`}
          ListEmptyComponent={ListEmptyComponent}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.verticalContent}
          ListFooterComponent={<Spacer space={20} />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

export default LabsAndSearch;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  searchInput: {
    marginBottom: 20,
  },
  tabletSearchInput: {
    maxWidth: 500,
    alignSelf: "center",
    marginBottom: 30,
  },
  labContainer: {
    flexDirection: "row",
    gap: 20,
    width: "100%",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  verticalContent: {
    paddingHorizontal: isTablet() ? 16 : 8,
    paddingBottom: 20,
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
