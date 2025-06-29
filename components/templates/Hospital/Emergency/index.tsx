import { StyleSheet, View } from 'react-native'
import React from 'react'
import EmergencyForm from '@/components/organisms/Hospital/Emergency/EmergencyForm'

const EmergencyScreenTemplate = () => {
  return (
    <View style={styles.container}>
      <EmergencyForm/>
    </View>
  )
}

export default EmergencyScreenTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
    }
})