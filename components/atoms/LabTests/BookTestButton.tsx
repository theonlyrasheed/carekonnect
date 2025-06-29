import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import { RelativePathString, router } from 'expo-router'

const BookTestButton = ({href, onPress, extraStyles}:{
    href?: RelativePathString
    onPress?: () => void
    extraStyles?: ViewStyle
}) => {
  return (
    <TouchableOpacity
    style={[styles.button, extraStyles]}
    onPress={onPress ? onPress : () => router.push(href as RelativePathString)}
    >
        <Text style={styles.text}>
            Book Test
        </Text>
    </TouchableOpacity>
  )
}

export default BookTestButton

const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 25,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.GREEN.ELEVEN,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.OTHERS.ENOKI
    },
    text: {
        fontSize: 10,
        color: Colors.OTHERS.DRUID_GREEN
    }
})