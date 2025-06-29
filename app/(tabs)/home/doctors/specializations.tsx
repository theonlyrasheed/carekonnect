import CustomSafeArea from "@/components/CustomSafeArea";
import EmptyFallback from "@/components/global/EmptyFallback";
import ErrorFallback from "@/components/global/ErrorFallback";
import SearchInput from "@/components/global/Inputs/SearchInput";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ScreenSection from "@/components/global/ScreenSection";
import Specializations from "@/components/organisms/Doctors/Specializations";
import { fetchSpecializations } from "@/services/doctors.service";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";

export default function DoctorSpecializationsScreen() {
  const specializations = useQuery({
    queryKey: ["specializations"],
    queryFn: fetchSpecializations,
  });

  return (
    <CustomSafeArea>
      <View style={styles.container}>
        <SearchInput
          placeholder="Search for Specializations"
          wrapperStyle={styles.searchInput}
        />

        <ScreenSection sectionTitle="Specializations">
          {specializations?.isPending && (
            <FullScreenLoader heading="" hideLoadingText size="small" />
          )}
          {specializations?.isError && (
            <ErrorFallback message={specializations?.error?.message} />
          )}
          {specializations?.data &&
          Array.isArray(specializations?.data) &&
          specializations?.data?.length > 0 ? (
            <Specializations specialties={specializations?.data} />
          ) : (
            <EmptyFallback message="No Specializations found" />
          )}
        </ScreenSection>
      </View>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 200,
  },
  searchInput: {
    marginBottom: 20,
  },
  iconContainer: {
    marginBottom: 8,
    aspectRatio: 1,
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  itemContainer: {
    flex: 1,
    maxWidth: "25%",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  itemText: {
    fontSize: 12,
  },
});
