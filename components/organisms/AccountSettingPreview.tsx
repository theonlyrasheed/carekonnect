import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import React from "react";
import IconContainer from "../atoms/IconContainer";
import ArrowRightIcon from "@/assets/icons/ArrowRight";

interface AccountSettingPreviewProps {
  SvgIcon: React.ReactNode;
  title: string;
  description: string;
  viewStyle?: StyleProp<ViewStyle>;
  // routerLink: string;
  onPress?: () => void;
}

const AccountSettingPreview = (props: AccountSettingPreviewProps) => {
  return (
    <TouchableOpacity
      // onPress={() => router.push(props.routerLink as Href<string>)}
      onPress={props.onPress}
    >
      <View style={[styles.container, props.viewStyle]}>
        <IconContainer SvgIcon={props.SvgIcon} />
        <View style={styles.content}>
          <Text style={styles.title}>{props.title}</Text>
          <Text style={styles.description}>{props.description}</Text>
        </View>
        <ArrowRightIcon style={styles.arrow} />
      </View>
    </TouchableOpacity>
  );
};

export default AccountSettingPreview;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
    gap: 10,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    marginBottom: 10,
    fontSize: 14,
    fontWeight: "600",
  },
  description: {
    fontSize: 12,
  },
  arrow: {
    marginLeft: "auto",
  },
});
