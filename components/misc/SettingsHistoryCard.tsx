import { View, Text, StyleSheet, Pressable } from "react-native";
import React from "react";
import IconContainer from "../atoms/IconContainer";
import CheckIcon from "@/assets/icons/Check";
import { Colors } from "@/constants/Colors";
// import { DateTime } from "luxon";
import ClockIcon from "@/assets/icons/Clock";
import { truncatedString } from "@/utils/general";
import StatusBadge from "../global/StatusBadge";
import Feather from '@expo/vector-icons/Feather';

interface Props {
  testName: string;
  lab: string;
  date: string;
  status: string;
  extraStyles?: object
  onPress?: () => void
}

const MAX_WORD_LENGTH = 20;

const SettingsHistoryCard = (props: Props) => {
  // const date = DateTime.fromISO(props.date).toFormat("dd LLL yyyy");
  const renderStatus = () => {
    switch (props.status?.toLowerCase()) {
      case "pending":
        
        return (
          <StatusBadge
          backgroundColor={Colors.OTHERS.GREAT_JOY}
          text="Pending"
          icon={<ClockIcon />}
          />
        )

      case "completed":
        
        return (
          <StatusBadge
          backgroundColor={Colors.OTHERS.SUCCULENT_GARDEN}
          text="Completed"
          icon={<Feather name="check-circle" size={10} color={Colors.GREEN.ELEVEN} />}
          />
        )

      case "results ready":
        
        return (
          <StatusBadge
          backgroundColor={Colors.OTHERS.BASILISK_LIZARD}
          text="Results ready"
          icon={<Feather name="check-circle" size={10} color={Colors.GREEN.ELEVEN} />}
          />
        )
    
      default:
        return (null)
    }
  }
  return (
    <Pressable
    style={[styles.container, props.extraStyles]}
    onPress={props.onPress}
    >
      <IconContainer SvgIcon={<CheckIcon />} />
      <View style={styles.infoContainer}>
        <Text style={styles.testName}>
          {truncatedString(props.testName, MAX_WORD_LENGTH)}
        </Text>
        <Text style={styles.labName}>
          {truncatedString(props.lab, MAX_WORD_LENGTH)} {" |"}
        </Text>
        <Text style={styles.dateText}>{props.date}</Text>
      </View>
      {renderStatus()}
    </Pressable>
  );
};

export default SettingsHistoryCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    padding: 16,
    backgroundColor: "white",
    borderRadius: 12,
    marginTop: 16,
    borderColor: Colors.OTHERS.SILENT_STORM,
    borderWidth: 1,
    width: '100%',
  },
  infoContainer: {
    marginLeft: 16,
  },
  testName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  labName: {
    fontSize: 14,
    color: Colors.OTHERS.BLACK_HALLOW,
    marginTop: 4,
  },
  dateText: {
    fontSize: 14,
    color: Colors.OTHERS.BLACK_HALLOW,
    marginTop: 2,
  },
  statusIconContainer: {
    marginLeft: "auto",
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    borderRadius: 8,
    paddingVertical: 2,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  pendingStatus: {
    backgroundColor: Colors.OTHERS.WATER_SLIDE,
  },
});
