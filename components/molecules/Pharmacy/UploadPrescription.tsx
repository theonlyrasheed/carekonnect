import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

interface Props {
  wrapperStyle?: ViewStyle;
  onPress: () => void;
}

const UploadPrescription = (props: Props) => {
  return (
    <TouchableOpacity onPress={props.onPress}>
      <View style={[styles.container, props.wrapperStyle]}>
        <Feather
          name="upload"
          size={moderateScale(24)}
          color={Colors.OTHERS.BASILISK_LIZARD}
          style={styles.font}
        />
        <Text style={styles.text}>Upload Prescription</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.GREEN.ELEVEN,
    fontWeight: "500",
    alignItems: "center",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(32),
  },
  font: {
    marginBottom: verticalScale(10),
  },
  text: {
    color: Colors.light.white,
    fontSize: moderateScale(14),
    fontWeight: "700",
  },
});

export default UploadPrescription;
