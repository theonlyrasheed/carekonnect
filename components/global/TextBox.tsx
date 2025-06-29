import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'

const TextBox = ({text}: {text: string}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  )
}

export default TextBox

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: Colors.OTHERS.FALLING_SNOW,
        padding: 16,
        borderRadius: 12
    },
    text: {
        ...TextStyles.BODY.MD,
        fontWeight: '700',
        lineHeight: 20
    },
})