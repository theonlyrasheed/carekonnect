import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { DateTime } from "luxon";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import StatusBadge from "@/components/global/StatusBadge";
import Button from "@/components/global/Button";
import EmptyFallback from "@/components/global/EmptyFallback";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";

interface AppointmentHistoryItem {
  id: string;
  appointmentStartAt?: string;
  appointmentEndAt?: string;
  appointmentDate?: string;
  startTime?: string;
  endTime?: string;
  doctorName?: string;
  status?: string;
  notes?: string;
  duration?: string;
}

interface AppointmentHistoryProps {
  appointments: AppointmentHistoryItem[];
  loading?: boolean;
  onView?: (item: AppointmentHistoryItem) => void;
}

const AppointmentHistory = ({
  appointments,
  loading = false,
  onView,
}: AppointmentHistoryProps) => {
  console.log("appointments", appointments);
  if (loading) return <FullScreenLoader heading='Loading appointments' />;

  if (!appointments || appointments.length === 0) {
    return (
      <EmptyFallback
        title='No appointments'
        message='There are no appointments to display for this patient.'
      />
    );
  }

  const statusColors: Record<string, string> = {
    upcoming: Colors.OTHERS.COLD_BLOODED,
    pending: Colors.OTHERS.COLD_BLOODED,
    accepted: Colors.OTHERS.COLD_BLOODED,
    completed: Colors.OTHERS.DELICATE_SAPLING,
    cancelled: Colors.OTHERS.KISS_OF_A_VAMPIRE,
    rejected: Colors.OTHERS.KISS_OF_A_VAMPIRE,
    reschedule: Colors.OTHERS.BLOSSOM,
  } as const;

  return (
    <>
      {appointments.map((item) => {
        const startISO =
          item.appointmentStartAt ||
          (item.appointmentDate && item.startTime
            ? `${item.appointmentDate}T${item.startTime}`
            : "");
        const endISO =
          item.appointmentEndAt ||
          (item.appointmentDate && item.endTime
            ? `${item.appointmentDate}T${item.endTime}`
            : "");

        const start = startISO ? DateTime.fromISO(startISO) : null;
        const end = endISO ? DateTime.fromISO(endISO) : null;

        const dateLabel = start?.isValid
          ? start.toLocaleString({
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : item.appointmentDate || "";

        const timeLabel = start?.isValid
          ? `${start.toLocaleString(DateTime.TIME_SIMPLE)}${end?.isValid ? ` - ${end.toLocaleString(DateTime.TIME_SIMPLE)}` : ""}`
          : item.startTime && item.endTime
            ? `${item.startTime} - ${item.endTime}`
            : "";

        const badgeColor =
          statusColors[String(item.status || "").toLowerCase()] ||
          Colors.OTHERS.DELICATE_SAPLING;

        return (
          <View key={item.id} style={styles.card}>
            {(startISO || item.status) && (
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

            <Text style={styles.doctorName}>{item.doctorName || "Doctor"}</Text>

            <View
              style={[
                styles.summaryBox,
                { backgroundColor: Colors.OTHERS.GREAT_JOY },
              ]}
            >
              <View style={styles.summaryContent}>
                <View style={styles.detailsCol}>
                  {timeLabel ? (
                    <View style={styles.row}>
                      <Text style={styles.summaryLabel}>Time:</Text>
                      <Text style={styles.summaryValue}>{timeLabel}</Text>
                    </View>
                  ) : null}

                  {item.duration ? (
                    <View style={[styles.row, { marginTop: 6 }]}>
                      <Text style={styles.summaryLabel}>Duration:</Text>
                      <Text style={styles.summaryValue}>{item.duration}</Text>
                    </View>
                  ) : null}

                  <View style={styles.row}>
                    <Text style={styles.summaryLabel}>Note:</Text>
                    <Text style={styles.summaryValue}>
                      {item.notes?.trim() || "—"}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionCol}>
                  <Button
                    text='View'
                    extraStyles={styles.viewButton}
                    onPress={() => {
                      // console.log("cliskded");
                      onView?.(item);
                    }}
                  />
                </View>
              </View>
            </View>
          </View>
        );
      })}
    </>
  );
};

export default AppointmentHistory;

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
    marginBottom: 12,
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
