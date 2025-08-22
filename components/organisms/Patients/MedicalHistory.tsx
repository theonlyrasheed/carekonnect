import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import StatusBadge from "@/components/global/StatusBadge";
import Button from "@/components/global/Button";
import { DateTime } from "luxon";
import EmptyFallback from "@/components/global/EmptyFallback";
import { IAppointmentApi } from "@/interfaces/doctors";
import { useQueryClient } from "@tanstack/react-query";
import { IPatient } from "@/interfaces/patient";
import { router } from "expo-router";

interface Props {
  patientId?: string;
}

const PatientMedicalHistory = ({ patientId }: Props) => {
  const queryClient = useQueryClient();

  const result = queryClient.getQueryData<IPatient>(["patient", patientId]);

  const renderItem = ({ item }: { item: IAppointmentApi }) => {
    const dtISO = item.appointmentStartAt || "";
    const dt = dtISO ? DateTime.fromISO(dtISO) : null;
    const dateLabel = dt?.isValid
      ? dt.toLocaleString({ day: "2-digit", month: "short", year: "numeric" })
      : dtISO;

    const badgeColor =
      item.status === "upcoming"
        ? Colors.OTHERS.COLD_BLOODED
        : Colors.OTHERS.DELICATE_SAPLING;

    const doctorName = item.doctor
      ? `Dr. ${[item.doctor.firstName, item.doctor.lastName].filter(Boolean).join(" ")}`
      : "Doctor";

    const diagnosis = item.notes?.trim() || "—";
    const treatment =
      (item.prescriptions || [])
        .map((p) => p?.inventory?.name || p?.dosageInstructions)
        .filter(Boolean)
        .join(", ") || "—";

    const handleView = () => {
      // router.push({
      //   pathname: APP_ROUTES
      // })
    };

    return (
      <View style={styles.card}>
        {(dtISO || item.status) && (
          <View style={styles.cardHeader}>
            <Text style={styles.dateText}>{dateLabel}</Text>
            {item.status ? (
              <StatusBadge
                backgroundColor={badgeColor}
                text={String(item.status)}
              />
            ) : null}
          </View>
        )}

        <Text style={styles.doctorName}>{doctorName}</Text>

        <View
          style={[
            styles.summaryBox,
            { backgroundColor: Colors.OTHERS.GREAT_JOY },
          ]}
        >
          <View style={styles.summaryContent}>
            <View style={styles.detailsCol}>
              <View style={styles.row}>
                <Text style={styles.summaryLabel}>Note:</Text>
                <Text style={styles.summaryValue}>{diagnosis}</Text>
              </View>
              <View style={[styles.row, { marginTop: 6 }]}>
                <Text style={styles.summaryLabel}>Treatment:</Text>
                <Text style={styles.summaryValue}>{treatment}</Text>
              </View>
            </View>

            <View style={styles.actionCol}>
              <Button
                text="View"
                extraStyles={styles.viewButton}
                onPress={handleView}
              />
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <>
      {result?.appointments.length ? (
        <FlatList
          data={result?.appointments}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          scrollEnabled={false}
        />
      ) : (
        <EmptyFallback
          title="No records found"
          message={
            result?.appointments.length
              ? "No matching appointments."
              : "No medical appointments to show."
          }
        />
      )}
    </>
  );
};

export default PatientMedicalHistory;

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  dateText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  doctorName: {
    ...TextStyles.BODY.LG,
    fontWeight: "700",
    marginBottom: 8,
  },
  summaryBox: {
    padding: 12,
    borderRadius: 8,
  },
  summaryContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  detailsCol: {
    flex: 1,
  },
  actionCol: {
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  summaryLabel: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.NATURE_SURROUNDS,
  },
  summaryValue: {
    ...TextStyles.BODY.MD,
    fontWeight: "600",
    marginLeft: 6,
    flexShrink: 1,
  },
  viewButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    height: 36,
  },
});
