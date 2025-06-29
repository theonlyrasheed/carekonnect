import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
// import { DocumentPickerAsset } from 'expo-document-picker';
import { Colors } from '@/constants/Colors';
import { truncateString } from '@/utils/util';
import * as FileSystem from 'expo-file-system';
import Feather from '@expo/vector-icons/Feather';
import TextStyles from '@/constants/TextStyles';

interface ISelectedFileType {
  fileName: string
  base64: string
}

const FileUpload = ({
  label,
  name,
  setFieldValue
  }: {
    label: string
    name: string
    setFieldValue?: (fieldName: string, fieldValue: any) => void
  }) => {
  const [selectedFile, setSelectedFile] = useState<ISelectedFileType | null>(null);

  useEffect(() => {
    if(setFieldValue && selectedFile) {
      setFieldValue(name, JSON.stringify(selectedFile))
    }
  }, [selectedFile])

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({type: 'application/pdf'});

    if (!result.canceled) {
      // Convert the selected image to Base64
      const base64 = await FileSystem.readAsStringAsync(result.assets[0].uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      setSelectedFile({
        base64: `data:image/png;base64${base64}`,
        fileName: result?.assets[0]?.name
      });
    } else {
      alert('You did not select any file.');
    }
  };

  return (
    <Pressable onPress={pickFile}>
        <View style={styles.container}>
            <Feather name="upload" size={24} color={Colors.OTHERS.BASILISK_LIZARD} />
            <Text style={styles.text}>{selectedFile ? truncateString(selectedFile.fileName, 20) : label}</Text>
        </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 88,
    gap: 16,
    backgroundColor: Colors.GREEN.ELEVEN,
    borderRadius: 8
  },
  text: {
    ...TextStyles.BODY.MD,
    color: '#FFFFFF'
  }
});

export default FileUpload;