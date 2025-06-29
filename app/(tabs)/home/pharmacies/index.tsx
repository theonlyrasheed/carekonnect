import { View, StyleSheet, FlatList } from "react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import UploadPrescription from "@/components/molecules/Pharmacy/UploadPrescription";
import CustomSafeArea from "@/components/CustomSafeArea";
import ExpertsCard from "@/components/molecules/Doctors/ExpertsCard";
import ScreenSection from "@/components/global/ScreenSection";
import ApplicationRoutes from "@/config/routes";
import PrescriptionCard from "@/components/organisms/Appointments/Prescriptions/PrescriptionCard";
import SearchInput from "@/components/global/Inputs/SearchInput";
import { router } from "expo-router";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { useQueries, useQuery } from "@tanstack/react-query";
import { fetchPharmacies } from "@/services/pharmacies.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import { fetchMyPrescriptions } from "@/services/prescriptions.service";
import { IPharmacy } from "@/interfaces/pharmacy";
import EmptyFallback from "@/components/global/EmptyFallback";
import Spacer from "@/components/global/Spacer";
import { calculateDistance } from "@/utils/location";
import { useUser } from "@/hooks/useUser";
import { IUser } from "@/interfaces/user-account";
import { IPrescription } from "@/interfaces/prescription";
import { fetchSearchItems } from "@/services/global.service";
import { debounce } from "lodash";

const PharmaciesScreen = () => {
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [pharmacies, medications] = useQueries({
    queries: [
      {
        queryKey: ["pharmacies", { limit: 4 }],
        queryFn: () => fetchPharmacies(4),
      },
      { queryKey: ["medication"], queryFn: fetchMyPrescriptions },
    ],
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
    enabled: !!searchQuery.trim(),
  });

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      if (query.trim()) {
        refetchSearch();
      }
    }, 500),
    [refetchSearch]
  );

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    debouncedSearch(text);
  };

  const location = (lat: number, long: number) => {
    return {
      location: {
        lat,
        long,
      },
    };
  };

  const goToPharmacyDetailsPage = (
    pharmacyId: string,
    pharmacyName: string
  ) => {
    router.push({
      pathname: ApplicationRoutes.PHARMACIES.PHARMACY_DETAILS,
      params: {
        id: pharmacyId,
        title: pharmacyName,
      },
    });
  };

  // Get active data based on search query
  const activePharmacyData = useMemo(() => {
    return searchQuery.trim()
      ? searchData?.pharmacy || []
      : pharmacies?.data?.data || [];
  }, [searchQuery, searchData, pharmacies?.data]);

  const isLoading = searchQuery.trim() ? isSearching : pharmacies?.isPending;
  const isError = searchQuery.trim() ? isSearchError : pharmacies?.isError;
  const error = searchQuery.trim() ? searchError : pharmacies?.error;

  const listEmptyPharmacy = () => {
    if (isLoading) {
      return <FullScreenLoader hideLoadingText heading="" size="small" />;
    }
    if (isError) {
      return (
        <ErrorFallback
          message={
            error?.message || "An error occurred while fetching pharmacies"
          }
        />
      );
    }

    if (!activePharmacyData.length) {
      return (
        <EmptyFallback
          title={
            searchQuery.trim()
              ? `No pharmacies found for "${searchQuery}"`
              : "No pharmacies available"
          }
          message={
            searchQuery.trim()
              ? "Try a different search term"
              : "We couldn't find any pharmacies at the moment. Try searching again or check back later."
          }
        />
      );
    }
  };

  console.log("pharmacies: ", pharmacies?.data?.data);

  const listEmptyMedication = () => {
    if (medications?.isPending) {
      return <FullScreenLoader hideLoadingText heading="" size="small" />;
    }
    if (medications?.isError) {
      return (
        <ErrorFallback
          message={
            medications?.error?.message ||
            "An error occurred while fetching medications"
          }
        />
      );
    }
    if (!medications?.data?.length) {
      return (
        <EmptyFallback
          title="You have no active prescriptions"
          message="Your prescriptions will appear here"
        />
      );
    }
    return null;
  };

  const renderPharmacyItem = ({ item }: { item: IPharmacy }) => (
    <ExpertsCard
      key={item.id}
      distance={calculateDistance(
        user as IUser,
        location(item.latitude || 0, item.longitude || 0)
      )}
      name={item.name}
      imageUri={item?.avatarurl || ""}
      useSquareImage
      href={`${ApplicationRoutes.PHARMACIES.INDEX}/${item.id}`}
      onGoToRoute={() => goToPharmacyDetailsPage(item.id, item.name)}
      specialization={"Pharmacy"}
      starRating={Number(item?.rating)}
      leftRatingAndDistance
      containerStyles={{
        flexGrow: 1,
        flexShrink: 1,
        maxWidth: 170,
      }}
    />
  );

  const renderMedicationItem = ({ item }: { item: IPrescription }) => (
    <PrescriptionCard
      key={item.id}
      medicationName={item?.inventory?.name}
      medicationDescription={item?.inventory?.description}
      date={item?.inventory?.expirationDate}
      id={item?.inventory?.barcode}
      wrapperStyle={{
        marginBottom: 12,
      }}
    />
  );

  return (
    <CustomSafeArea removeTopSpacing>
      <FlatList
        data={[]} // Empty array since we're rendering sections manually
        contentContainerStyle={{
          paddingHorizontal: scale(20),
          paddingBottom: verticalScale(100),
        }}
        ListHeaderComponent={
          <>
            <Spacer space={30} />
            <SearchInput
              placeholder="Search for Pharmacy or Medication"
              wrapperStyle={styles.searchInput}
              onChange={handleSearchChange}
              value={searchQuery}
            />
            <UploadPrescription
              wrapperStyle={styles.uploadBtn}
              onPress={() =>
                router.push(ApplicationRoutes.PRESCRIPTIONS.UPLOAD_PRESCRIPTION)
              }
            />
          </>
        }
        renderItem={null} // We're not using this since we have sections
        ListFooterComponent={
          <View style={styles.container}>
            <ScreenSection
              sectionTitle="Pharmacy"
              link={{
                text: "View All",
                href: ApplicationRoutes.PHARMACIES.ALL_PHARMACIES,
              }}
            >
              <FlatList
                data={activePharmacyData || []}
                renderItem={renderPharmacyItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.pharmacies}
                scrollEnabled={false}
                ListEmptyComponent={listEmptyPharmacy}
              />
            </ScreenSection>
            <ScreenSection
              sectionTitle="My Prescriptions"
              link={{
                text: "View All",
                href: ApplicationRoutes.PHARMACIES.ALL_PHARMACIES,
              }}
            >
              <FlatList
                data={medications?.data || []}
                renderItem={renderMedicationItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                ListEmptyComponent={listEmptyMedication}
              />
            </ScreenSection>
          </View>
        }
      />
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pharmacies: {
    justifyContent: "space-between",
    marginBottom: verticalScale(25),
    gap: moderateScale(10),
  },
  searchInput: {
    marginBottom: verticalScale(25),
  },
  uploadBtn: {
    marginBottom: verticalScale(25),
  },
});

export default PharmaciesScreen;
