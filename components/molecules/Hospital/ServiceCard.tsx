import { View, Text, StyleSheet, Pressable } from "react-native";
import React from "react";
import IconContainer from "@/components/atoms/IconContainer";
import CheckIcon from "@/assets/icons/Check";
import { Colors } from "@/constants/Colors";
import { truncatedString } from "@/utils/general";
import StatusBadge from "@/components/global/StatusBadge";
import Feather from '@expo/vector-icons/Feather';
import CapsuleIcon from "@/assets/icons/Capsule";

interface Props {
  serviceName: string;
  description: string;
  extraStyles?: object
  onPress?: () => void
}

const MAX_WORD_LENGTH = 20;

const HospitalServiceCard = (props: Props) => {
  // const date = DateTime.fromISO(props.date).toFormat("dd LLL yyyy");

  return (
    <View
    style={[styles.container, props.extraStyles]}
    >
      <IconContainer
      SvgIcon={<CapsuleIcon />}
      style={{backgroundColor: Colors.OTHERS.BASILISK_LIZARD}}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.testName}>
          {truncatedString(props.serviceName, MAX_WORD_LENGTH)}
        </Text>
        <Text style={styles.description}>
          {props.description}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Pressable onPress={props.onPress}>
            <StatusBadge
            backgroundColor={Colors.OTHERS.BASILISK_LIZARD}
            text="Book service"
            icon={<Feather name="calendar" size={10} color={Colors.GREEN.ELEVEN} />}
            />
        </Pressable>
      </View>
    </View>
  );
};

export default HospitalServiceCard;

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
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  description: {
    fontSize: 14,
    color: Colors.OTHERS.BLACK_HALLOW,
    marginTop: 4,
    width: '100%'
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
  buttonContainer: {
    width: 70
  }
});
