import { Text } from "react-native";
import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import ProfileSettingsForm from "@/components/forms/settings/ProfileForm";
import CustomImagePicker from "@/components/global/images/ImagePicker";
import { StyleSheet } from "react-native";
import SettingsFormWrapper from "@/components/atoms/FormWrapper";
import InitialsAvatar from "@/components/global/InitialsAvatar";
import { useUser } from "@/hooks/useUser";
import { uploadImage, uploadImageToCloudinary } from "@/services/cloudinary";
import {
  CLOUDINARY_CLOUDNAME,
  CLOUDINARY_UPLOAD_PRESET,
} from "@/app/constants/general";
import { getSplitIndex } from "@/utils/general";
import Spacer from "@/components/global/Spacer";

const ProfileUpdateScreen = () => {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploadErrorMsg, setUploadErrorMsg] = useState<string | null>(null);
  const { user } = useUser();
  const handleImageChange = async () => {
    const data = await uploadImage(image!, fileName!);
    if (data.error) {
      setUploadErrorMsg(data.error);
      return;
    }
    return data;
  };
  return (
    <CustomSafeArea removeTopSpacing>
      <SettingsFormWrapper spacer={100}>
        <Spacer space={50} />
        <CustomImagePicker
          image={image}
          setImage={setImage}
          setFileName={setFileName}
          wrapperStyle={styles.avatarContainer}
          useDefaultImageStyle
          trigger={<Text style={styles.text}>Change Image</Text>}
          aspectRatio={[4,4]}
          defaultImage={
            <InitialsAvatar
              firstName={user?.firstName || "NA"}
              lastName={user?.lastName || ""}
            />
          }
        />

        <ProfileSettingsForm
          uploadProfileImage={handleImageChange}
          pickedImage={image}
          uploadErrorMsg={uploadErrorMsg}
        />
        <Spacer space={50} />
        <Spacer space={50} />

      </SettingsFormWrapper>
    </CustomSafeArea>
  );
};

export default ProfileUpdateScreen;

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    textAlign: "center",
  },
  avatarContainer: {
    marginBottom: 48,
  },
});
