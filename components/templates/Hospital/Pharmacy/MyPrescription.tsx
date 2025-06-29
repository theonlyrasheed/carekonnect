import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SearchInput from '@/components/global/Inputs/SearchInput'
import MyPrescriptionTabs from '@/components/organisms/Hospital/Pharmacy/MyPrescriptionTabs'

const MyPrescriptionTemplate = () => {
  return (
    <View style={styles.container}>
        <SearchInput placeholder='Search for Prescription'/>
        <MyPrescriptionTabs/>
    </View>
  )
}

export default MyPrescriptionTemplate

const styles = StyleSheet.create({
    container: {
        width:'100%',
        paddingHorizontal: 20,
        gap: 20,
        paddingBottom: 100
    }
})