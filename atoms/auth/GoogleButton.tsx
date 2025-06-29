import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import GoogleSVG from '@/assets/icons/Google'

const GoogleButton = () => {
  return (
    <Pressable style={styles.authButton}>
      <GoogleSVG/>
    </Pressable>
  )
}

export default GoogleButton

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