import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';

const FacebookButton = () => {
  return (
    <Pressable style={styles.authButton}>
        <FontAwesome name="facebook-f" size={20} color="#3C5A99" />
    </Pressable>
  )
}

export default FacebookButton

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