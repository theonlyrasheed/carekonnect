import React, { ReactNode, useEffect } from "react";
import { Image, View, StyleSheet, ImageStyle, ViewStyle } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Colors } from "@/constants/Colors";
import TriggerButton from "./TriggerButton";
import { useUser } from "@/hooks/useUser";

interface ImagePickerProps {
  imageStyle?: ImageStyle;
  trigger: ReactNode;
  useDefaultImageStyle?: boolean;
  wrapperStyle?: ViewStyle;
  image: string | null;
  setImage: React.Dispatch<React.SetStateAction<string | null>>;
  setFileName: React.Dispatch<React.SetStateAction<string | null>>;
  defaultImage: ReactNode; // Component or URI to display as the default
  aspectRatio?: [number, number]
}

export default function CustomImagePicker({
  imageStyle,
  trigger,
  useDefaultImageStyle = false,
  wrapperStyle,
  image,
  setImage,
  defaultImage,
  setFileName,
  aspectRatio
}: ImagePickerProps) {
  const { user } = useUser();

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images", "livePhotos"],
        allowsEditing: true,
        aspect: aspectRatio || [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        const selectedImageUri = result.assets[0].uri;
        setImage(selectedImageUri);
        setFileName(selectedImageUri.split("/").pop() || "upload.jpg");
      }
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  useEffect(() => {
    if (image) {
      setFileName(image?.split("/").pop() || null);
    }
  }, [image, user?.profile?.avatarUrl]);

  return (
    <View style={[wrapperStyle]}>
      <View style={styles.imageContainer}>
        {image || user?.profile?.avatarUrl ? (
          <Image
            source={{ uri: image || user?.profile?.avatarUrl }}
            style={[useDefaultImageStyle && styles.image, imageStyle]}
          />
        ) : typeof defaultImage === "string" ? (
          <Image
            source={{ uri: defaultImage }}
            style={[styles.image, imageStyle]}
          />
        ) : (
          <View style={[styles.defaultImageContainer]}>{defaultImage}</View>
        )}
      </View>
      <TriggerButton onPress={pickImage}>{trigger}</TriggerButton>
    </View>
  );
}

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
  defaultImageContainer: {
    width: 82,
    height: 82,
    borderRadius: 41,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
  },
  button: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
});
