import React from "react";
import styled from "styled-components/native";
import colors from "@/constants/theme";
import { fileUploadForm } from "../../store/uploadForm";
import * as DocumentPicker from "expo-document-picker";
import UploadService from "../../services/upload.service";
import Toast from "react-native-toast-message";
import { Icon } from "@rneui/themed";
import { Alert } from "react-native";

export default function FilePickerForm({
  onChange,
  selected,
}: {
  onChange: any;
  selected?: boolean;
}) {
  const [assets, setAssets] = React.useState<any>(null);
  const handlePick = async () => {
    try {
      const { assets, canceled } = await DocumentPicker.getDocumentAsync({
        multiple: false,
        copyToCacheDirectory: true,
        type: [
          "image/*",
          "application/msword",
          "application/pdf",
          "application/sql",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          ".pdf",
          ".doc",
          ".docx",
          ".emmsdan",
        ],
      });
      if (canceled) return;
      setAssets(assets);
      onChange?.(assets);
    } catch (e) {
      Toast.show({
        type: "error",
        text1: "The file you selected is invalid. Try again.",
      });
    }
  };

  const handleRemoveFile = () => {
    Alert.alert("Remove file", `Are you sure you want to remove this file`, [
      {
        onPress: () => {
          setAssets(null);
          onChange?.(null);
        },
        text: "Yes, remove",
      },
      {
        text: "No, keep file",
      },
    ]);
  };

  return (
    <>
      <FilePickerWrapper $selected={!!assets || selected} onPress={handlePick}>
        <FilePickerText>
          {assets || selected ? "File selected" : "Click to select file"}
        </FilePickerText>
      </FilePickerWrapper>
      {assets?.map((doc: any) => (
        <SelectedFile key={doc?.uri} onPress={handleRemoveFile}>
          <FileName>{doc.name}</FileName>
          <Icon name={"close"} color={colors.error} size={18} />
        </SelectedFile>
      ))}
    </>
  );
}

const FilePickerWrapper = styled.Pressable<{ $selected?: boolean }>`
  height: 100px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  ${({ $selected }) =>
    $selected
      ? `
    background-color: ${colors.overlayPrimary};
  `
      : `border: 1px solid ${colors.border};`}
`;

const SelectedFile = styled.Pressable`
  height: 40px;
  background-color: ${colors.overlayPrimary};
  border-radius: 6px;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  flex-direction: row;
`;

const FileName = styled.Text`
  font-family: InriaSans_400Regular;
  font-size: 13px;
  color: ${colors.primary};
`;

const FilePickerText = styled.Text`
  font-family: InriaSans_400Regular;
  font-size: 15px;
  color: ${colors.textGray};
`;
