import React from "react";
import { View, StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import { Colors } from "@/constants/Colors";
import Button from "@/components/global/Button";
import LabTestCard, {
  LabTestStatus,
} from "@/components/organisms/Appointments/LabTests/LabTestCard";
import { useQuery } from "@tanstack/react-query";
import { getTestRecommendations } from "@/services/labs.service";
import { router } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { formatDate } from "@/utils/date";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";
import ErrorFallback from "@/components/global/ErrorFallback";

const LabTestsIndex = () => {
  const { appointmentId, patientId } = useLocalSearchParams();

  const result = useQuery({
    queryKey: ["test-recommendations", { appointmentId, patientId }],
    queryFn: () =>
      getTestRecommendations({
        appointmentId: appointmentId as string,
        patientId: patientId as string,
      }),
  });

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <Spacer space={16} />
        {result.isPending && (
          <FullScreenLoader
            heading="Loading lab test recommendations"
            hideLoadingText
            size="small"
          />
        )}
        {!result.isPending && result.error && (
          <ErrorFallback
            title="Error"
            message="Failed to load test recommendations"
          />
        )}
        {!result.isPending && !result.error && !result.data?.data?.length && (
          <EmptyFallback
            title="No lab test recommendations"
            message="You haven't created any test recommendations yet."
          />
        )}
        {!result.isPending && !result.error && !!result.data?.data?.length && (
          <>
            {result.data.data.map((t) => (
              <LabTestCard
                key={t.id}
                title={t.name}
                subtitle={
                  `${t.user?.firstName ?? ""} ${t.user?.lastName ?? ""}`.trim() ||
                  "Patient"
                }
                date={t.createdAt ? formatDate(t.createdAt) : ""}
                status={
                  (t.followUpAppointment
                    ? "Pending"
                    : "Completed") as LabTestStatus
                }
                onPress={() =>
                  router.push({
                    pathname: "/(tabs)/appointments/lab-tests/test-details",
                    params: { id: t.id },
                  })
                }
              />
            ))}
          </>
        )}
      </View>
    </CustomSafeArea>
  );
};

export default LabTestsIndex;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.OTHERS.mainBackground,
    flex: 1,
  },
});
