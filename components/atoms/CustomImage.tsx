import { Image, ImageStyle } from "expo-image";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
const UserProfileImage = require("@/assets/images/user-profile.png");

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

interface CustomImageProps {
  viewStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  isRounded?: boolean;
  imageUrl: string;
}

export default function CustomImage(props: CustomImageProps) {
  return (
    <View
      style={[
        styles.container,
        props.isRounded && styles.roundedContainer,
        props.viewStyle,
      ]}
    >
      <Image
        style={[
          styles.image,
          props.isRounded && styles.roundedImage,
          props.imageStyle,
        ]}
        source={props.imageUrl || UserProfileImage}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 61,
    height: 61,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  roundedContainer: {
    borderRadius: 41, // half of width/height for circular shape
  },
  roundedImage: {
    borderRadius: 41,
  },
});
