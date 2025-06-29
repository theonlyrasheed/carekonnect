import { Colors } from "@/constants/Colors";
import { ImageStyle } from "expo-image";
import { Image, StyleSheet, View } from "react-native";

interface ImageContainerProps {
  image: string;
  imageStyle?: ImageStyle;
  useDefaultImageStyle?: boolean;
}

const ImageContainer = ({
  image,
  imageStyle,
  useDefaultImageStyle,
}: ImageContainerProps) => {
  return (
    <View style={styles.imageContainer}>
      <Image
        source={{ uri: image }}
        style={[useDefaultImageStyle && styles.image, imageStyle]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  image: {
    width: 82,
    height: 82,
    borderRadius: 41,
  },
  button: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
});

export default ImageContainer;
