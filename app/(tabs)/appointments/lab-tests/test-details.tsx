import { StyleSheet, View, ScrollView, Text } from "react-native";
import React, { useMemo } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import DetailsLayout from "@/components/global/DetailsLayout";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { getTestRecommendationById } from "@/services/labs.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import { formatDate, formatTime } from "@/utils/date";
import LabTestReceiptPDF from "@/components/atoms/LabTests/LabTestReceiptPDF";

const LabTestDetails = () => {
  const { id } = useLocalSearchParams();
  console.log("id", id);
  const { data, isPending, error } = useQuery({
    queryKey: ["test-recommendation", id],
    queryFn: () => getTestRecommendationById(id as string),
    enabled: !!id,
  });

  console.log("data", data);

  const items = useMemo(() => {
    const r = data;
    if (!r) return [] as { label: string; value: string | number }[];

    try {
      // Access the appointment data correctly
      const appointment = r.appointment || {};
      const labDetails = appointment?.laboratoryDetails || {};
      const labTest = appointment?.laboratoryTest || {};

      const labName = labDetails?.name || appointment?.hospitalName || "—";
      const labAddress =
        labDetails?.address || appointment?.hospitalAddress || "—";
      const sampleType = appointment?.sampleType || "—";
      const amount = appointment?.price || appointment?.fee || undefined;
      const dateISO =
        appointment?.appointmentAt ||
        appointment?.appointmentDate ||
        appointment?.date;

      return [
        { label: "Test Name", value: labTest?.name || r.name || "—" },
        { label: "Lab Name", value: labName },
        { label: "Test Number", value: appointment?.testNumber || "—" },
        {
          label: "Test Mode",
          value: appointment?.mode
            ? appointment.mode === "home"
              ? "Home Collection"
              : "Lab Appointment"
            : "—",
        },
        { label: "Lab Address", value: labAddress },
        { label: "Date", value: dateISO ? formatDate(dateISO) : "—" },
        { label: "Time", value: dateISO ? formatTime(dateISO) : "—" },
        { label: "Sample Type", value: sampleType },
        {
          label: "Status",
          value: (appointment?.status ||
            (r.followUpAppointment ? "Pending" : "Completed")) as string,
        },
        ...(amount ? [{ label: "Amount", value: amount as number }] : []),
      ];
    } catch (error) {
      console.error("Error processing lab test details:", error);
      return [
        { label: "Test Name", value: r.name || "—" },
        { label: "Error", value: "Unable to load details" },
      ];
    }
  }, [data]);

  return (
    <CustomSafeArea>
      <ScrollView>
        <View style={styles.container}>
          {isPending && (
            <FullScreenLoader
              heading=''
              loadingText=''
              hideLoadingText
              size='small'
            />
          )}
          {!isPending && error && (
            <ErrorFallback
              title='Not Found'
              message='Test recommendation not found'
            />
          )}
          {!isPending && !error && data && (
            <>
              <DetailsLayout items={items} />
              {data.comment ? (
                <View style={styles.summaryBox}>
                  <View>
                    <View style={styles.summaryInner}>
                      <Text style={styles.summaryText}>{data.comment}</Text>
                    </View>
                  </View>
                  <LabTestReceiptPDF appointment={data} />
                </View>
              ) : (
                <View style={{ width: "100%" }}>
                  <LabTestReceiptPDF appointment={data} />
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </CustomSafeArea>
  );
};

export default LabTestDetails;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "stretch",
    paddingHorizontal: 20,
    gap: 12,
  },
  summaryBox: {
    gap: 20,
  },
  summaryInner: {
    backgroundColor: Colors.GREEN.SEVEN,
    borderRadius: 12,
    padding: 16,
  },
  summaryText: {
    color: Colors.OTHERS.WHITE,
    fontSize: 14,
    fontWeight: "600",
  },
});
