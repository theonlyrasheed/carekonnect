import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'
import FacebookButton from '@/atoms/auth/FacebookButton'
import GoogleButton from '@/atoms/auth/GoogleButton'
import InstagramButton from '@/atoms/auth/InstagramButton'

const OtherSignInOptions = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Other sign in options
      </Text>

      <View style={styles.buttonContainer}>
        <FacebookButton/>
        <GoogleButton/>
        <InstagramButton/>
      </View>
    </View>
  )
}

export default OtherSignInOptions

const styles = StyleSheet.create({
    container: {
        gap: 12,
        alignItems: 'center'
    },
    title: {
        ...TextStyles.BODY.MD
    },
    buttonContainer: {
        gap: 11,
        justifyContent: 'center',
        alignItems: 'flex-start',
        flexDirection: 'row'
    }
})