import { StyleSheet, Text, Pressable } from 'react-native'
import React from 'react'
import * as Clipboard from 'expo-clipboard';
import TextStyles from '@/constants/TextStyles';
import Toast from 'react-native-toast-message';

const CopyToClipboard = ({
    label,
    textToCopy
}: {
    label: string
    textToCopy: string
}) => {

    const copyToClipboard = async() => {
        await Clipboard.setStringAsync(textToCopy);
        Toast.show({
            type: "success",
            text1: 'Text copied to clipboard'
        })
    };

  return (
    <Pressable onPress={copyToClipboard}>
        <Text style={styles.label}>{label}</Text>
    </Pressable>
  )
}

export default CopyToClipboard

const styles = StyleSheet.create({
    label: {
        ...TextStyles.BODY.MD,
        fontWeight: '500',
        textDecorationStyle: 'solid',
        textDecorationLine: 'underline',
    }
})