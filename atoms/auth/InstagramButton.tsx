import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Instagram from '@/assets/icons/Instagram';

const InstagramButton = () => {
  return (
    <Pressable style={styles.authButton}>
        <Instagram />
    </Pressable>
  )
}

export default InstagramButton

const styles = StyleSheet.create({
    authButton: {
        height: 50,
        width: 50,
        borderWidth: 1,
        borderRadius: 50,
        backgroundColor: "#EFF2E7",
        borderColor: "#D8DADC",
        justifyContent: 'center',
        alignItems: 'center'
    }
})