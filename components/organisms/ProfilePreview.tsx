import {
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  ImageStyle,
} from "react-native";
import React from "react";
import CustomImage from "../atoms/CustomImage";
import InitialsAvatar from "../global/InitialsAvatar";
import { getSplitIndex } from "@/utils/general";

interface ProfilePreviewProps {
  title: string;
  description: string;
  imageViewStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  imageUrl: string;
}
const ProfilePreview = (props: ProfilePreviewProps) => {
  return (
    <View style={[styles.container, props.containerStyle]}>
      {props.imageUrl ? (
        <CustomImage
          isRounded
          imageStyle={props.imageStyle}
          viewStyle={props.imageViewStyle}
          imageUrl={props.imageUrl}
        />
      ) : (
        <InitialsAvatar
          firstName={getSplitIndex(props.title, 0)}
          lastName={getSplitIndex(props.title, 1)}
        />
      )}
      <View style={styles.content}>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.description}>{props.description}</Text>
      </View>
    </View>
  );
};

export default ProfilePreview;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    marginBottom: 10,
    fontSize: 18,
    fontWeight: "700",
  },
  description: {
    fontSize: 14,
  },
});
