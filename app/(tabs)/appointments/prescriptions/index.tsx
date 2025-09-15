import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import { Colors } from "@/constants/Colors";
import PrescriptionCard from "@/components/organisms/Appointments/Prescriptions/PrescriptionCard";
import Button from "@/components/global/Button";
import SearchInput from "@/components/global/Inputs/SearchInput";
import { APP_ROUTES } from "@/config/routes";
import { router, useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchPatientPrescriptions } from "@/services/prescriptions.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";

const mapStatus = (s?: string) =>
  s === "completed" ? "Delivered" : s === "active" ? "Pending" : "Cancelled";

const PrescriptionsIndex = () => {
  const [query, setQuery] = React.useState("");
  const { patientId } = useLocalSearchParams<{ patientId?: string }>();

  const result = useQuery({
    queryKey: ["patient-prescriptions", patientId],
    queryFn: () => fetchPatientPrescriptions(patientId as string),
    enabled: !!patientId,
  });

  // console.log("resulttttt", result);
  // console.log("rest actually", result?.data?.data)

  const prescriptions = (result.data ?? []) as any[];

  const filtered = React.useMemo(() => {
    const list = prescriptions;
    if (!query) return list;
    const q = query.toLowerCase();
    return list.filter((p) => {
      const name = p.inventory?.name?.toLowerCase?.() || "";
      const desc = p.inventory?.description?.toLowerCase?.() || "";
      const id = String(p.id || "").toLowerCase();
      return name.includes(q) || desc.includes(q) || id.includes(q);
    });
  }, [prescriptions, query]);

  console.log({
    filtered,
  });

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <Spacer space={12} />

        <SearchInput
          placeholder="Search for drugs"
          onSearch={(text) => setQuery(text || "")}
        />
        {/* 
        <Spacer space={16} />

        <Button
          text="Create New Prescription"
          variant="secondary"
          onPress={() => router.push(APP_ROUTES.PRESCRIPTIONS.CREATE)}
        /> */}

        <Spacer space={16} />

        {!patientId ? (
          <EmptyFallback
            title="No patient selected"
            message="This page needs a patient id to load prescriptions."
          />
        ) : result.isLoading ? (
          <FullScreenLoader
            hideLoadingText
            size="small"
            heading=""
            loadingText=""
          />
        ) : !Boolean(filtered.length) ? (
          <EmptyFallback
            title="No prescriptions"
            message="This patient has no prescriptions yet."
          />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <PrescriptionCard
                id={item.inventory?.sku || item.id}
                date={item.createdAt}
                medicationName={item.inventory?.name || "Prescription"}
                medicationDescription={
                  item.inventory?.description || item.dosageInstructions
                }
                status={mapStatus(item.status)}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            contentContainerStyle={{ paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </CustomSafeArea>
  );
};

export default PrescriptionsIndex;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.OTHERS.mainBackground,
    flex: 1,
  },
});
