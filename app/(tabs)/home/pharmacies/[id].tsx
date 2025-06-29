import { View, Text, StyleSheet, ScrollView } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import PharmacyHeroCard from "@/components/organisms/Pharmacy/PharmacyHeroCard";
import DrugsAndSearch, {
  prescriptionPharmacies,
} from "@/components/organisms/Appointments/Prescriptions/DrugsAndSearch";
import AddToCartCard from "@/components/global/Cart/AddToCartCard";
import SearchInput from "@/components/global/Inputs/SearchInput";
import Spacer from "@/components/global/Spacer";
import { Colors } from "@/constants/Colors";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { Href, useLocalSearchParams } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchPharmacyById,
  fetchPharmacyDrugs,
  searchPharmacyDrugs,
} from "@/services/pharmacies.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import { IPharmacyDrug } from "@/interfaces/pharmacy";
import type { ICartPayload } from "@/interfaces/cart";
import toast from "@/libs/toast";
import useDebouncedSearch from "@/hooks/useDebouncedSearch";
import EmptyFallback from "@/components/global/EmptyFallback";
import { debounce } from "lodash";
import ApplicationRoutes from "@/config/routes";

const PharmacyInfoScreen = () => {
  const { id } = useLocalSearchParams();
  const [drugs, setDrugs] = useState<IPharmacyDrug[] | null>(null)
  const [searchQuery, setSearchQuery] = useState("");
  // const queryClient = useQueryClient()

  const {
    data: searchData,
    isFetching: isSearching,
    isError: isSearchError,
    error: searchError,
    refetch: refetchSearch,
  } = useQuery({
    queryKey: ["search", id],
    queryFn: () => searchPharmacyDrugs(id as string, searchQuery as string),
    enabled: !!searchQuery
  });

  // console.log("searchData: ",searchData)

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      if (query.trim()) {
        refetchSearch();
      }
    }, 500),
    [searchQuery]
  );

  const handleSearchChange = (text: string) => {
    setSearchQuery?.(text);
    if (text.length > 0) {
      debouncedSearch(text);
    }
  };

  const pharmacy = useQuery({
    queryKey: ["pharmacy", id],
    queryFn: () => fetchPharmacyById(id as string),
    enabled: !!id,
  });

  const pharmacyDrugs = useQuery({
    queryKey: ["pharmacy-drugs", id],
    queryFn: () => fetchPharmacyDrugs(id as string),
    enabled: !!id,
  });

  // if(!pharmacyDrugs?.isFetching && !pharmacyDrugs?.isError) {
  //   console.log("drugs: ", pharmacyDrugs?.data)
  // }

  useEffect(() => {
    pharmacyDrugs?.data?.data && setDrugs(pharmacyDrugs.data.data);
  }, [pharmacyDrugs]);

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView>
        {pharmacy?.isPending && (
          <FullScreenLoader hideLoadingText heading="" size="small" />
        )}
        {pharmacy?.isError && (
          <ErrorFallback
            message={
              pharmacy?.error?.message || "Error fetching pharmacy information"
            }
          />
        )}
        {pharmacy?.data && <PharmacyHeroCard pharmacy={pharmacy?.data} />}
        <View style={styles.contentContainer}>
          <View>
            <Text style={styles.searchText}>Search Product</Text>
            <SearchInput
              placeholder="Search for Drugs"
              wrapperStyle={styles.searchInput}
              onSubmit={(val) => debouncedSearch(val || "")}
            />
          </View>

          <View style={styles.pharmaciesContainer}>
            {pharmacy?.isPending && (
              <FullScreenLoader hideLoadingText heading="" size="small" />
            )}
            {pharmacy?.isError && (
              <ErrorFallback
                message={
                  pharmacy?.error?.message ||
                  "Error fetching pharmacy information"
                }
              />
            )}
            {searchQuery?.length > 0 ? (
              <>
                {isSearching && (
                  <FullScreenLoader hideLoadingText heading="" size="small" />
                )}
                {isSearchError && (
                  <ErrorFallback
                    message={
                      searchError?.message ||
                      "Error searching for drugs"
                    }
                  />
                )}
                {searchData?.data && searchData.data.length === 0 && (
                  <EmptyFallback title="No Drugs Found"/>
                )}
                {searchData?.data && searchData.data.length > 0 && searchData.data.map((drug: IPharmacyDrug, i) => (
                  <AddToCartCard
                    key={i}
                    title={drug?.name}
                    description={drug?.description as string}
                    imageSource={drug?.thumbnail ? {uri: drug?.thumbnail} : require("@/assets/images/pharmacy/red-seal.png")}
                    distance={0}
                    starRating={0}
                    href={ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO.replace("[id]", drug?.id) as Href}
                    type="drug"
                    doses={drug?.doses}
                    inventoryId={drug?.id}
                    pharmacyId={pharmacy?.data?.id}
                  />
                ))}
              </>
            ) : (
              <>
                {drugs && drugs.length === 0 && (
                  <EmptyFallback title="No Drugs Found"/>
                )}
                {drugs && drugs.length > 0 && searchQuery?.length == 0 && drugs.map((drug: IPharmacyDrug, i) => (
                  <AddToCartCard
                    key={i}
                    title={drug?.name}
                    description={drug?.description as string}
                    imageSource={drug?.thumbnail ? {uri: drug?.thumbnail} : require("@/assets/images/pharmacy/red-seal.png")}
                    distance={0}
                    starRating={0}
                    href={ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO.replace("[id]", drug?.id) as Href}
                    type="drug"
                    doses={drug?.doses}
                    inventoryId={drug?.id}
                    pharmacyId={pharmacy?.data?.id}
                  />
                ))}
              </>
            )}
          </View>
        </View>

        <Spacer space={verticalScale(100)} />
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: moderateScale(20),
    width: "100%",
  },
  pharmaciesContainer: {
    gap: moderateScale(20),
    width: "100%",
    justifyContent: "center",
  },
  searchText: {
    fontSize: moderateScale(16),
    fontWeight: 600,
    color: Colors.OTHERS.KYOTO_HOUSE,
    marginTop: verticalScale(18),
    marginBottom: verticalScale(10),
  },
  searchInput: {
    marginBottom: verticalScale(16),
  },
  contentContainer: {
    marginHorizontal: scale(20),
  },
});

export default PharmacyInfoScreen;
