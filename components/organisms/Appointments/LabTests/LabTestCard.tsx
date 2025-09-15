import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import { Feather } from "@expo/vector-icons";

export type LabTestStatus = "Pending" | "Completed";

export interface LabTestCardProps {
  title: string;
  subtitle: string;
  date: string;
  status: LabTestStatus;
  onPress?: () => void;
}

const LabTestCard: React.FC<LabTestCardProps> = ({
  title,
  subtitle,
  date,
  status,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconCol}>
        <View style={styles.checkCircle}>
          <Feather name="check" size={28} color={Colors.GREEN.ELEVEN} />
        </View>
      </View>
      <View style={styles.infoCol}>
        <View style={styles.row}>
          <Text style={styles.title}>{title}</Text>
          <StatusBadge status={status} />
        </View>
        <Text style={styles.subtitle}>
          {subtitle} | {date}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const StatusBadge: React.FC<{ status: LabTestStatus }> = ({ status }) => {
  const isPending = status === "Pending";
  return (
    <View
      style={[
        styles.badge,
        isPending ? styles.badgePending : styles.badgeCompleted,
      ]}
    >
      <Feather
        name="clock"
        size={14}
        color={isPending ? Colors.OTHERS.KYOTO_HOUSE : Colors.GREEN.ELEVEN}
        style={{ marginRight: 4 }}
      />
      <Text
        style={[
          styles.badgeText,
          isPending ? styles.badgeTextPending : styles.badgeTextCompleted,
        ]}
      >
        {status}
      </Text>
    </View>
  );
};

export default LabTestCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
  },
  iconCol: {
    marginRight: 16,
  },
  checkCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.GREEN.ONE,
    alignItems: "center",
    justifyContent: "center",
  },
  infoCol: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  title: {
    ...TextStyles.BODY.LG,
    fontWeight: "700",
    color: Colors.OTHERS.KYOTO_HOUSE,
    flex: 1,
  },
  subtitle: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
    opacity: 0.8,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginLeft: 8,
  },
  badgePending: {
    backgroundColor: Colors.OTHERS.WATER_SLIDE,
  },
  badgeCompleted: {
    backgroundColor: Colors.GREEN.ONE,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 2,
  },
  badgeTextPending: {
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  badgeTextCompleted: {
    color: Colors.GREEN.ELEVEN,
  },
});
