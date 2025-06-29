import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SearchInput from '@/components/global/Inputs/SearchInput'

const HospitalSearchBar = () => {
  return (
    <View style={styles.container}>
      <SearchInput
      placeholder='Search for hospitals'
      />
    </View>
  )
}

export default HospitalSearchBar

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 20
    }
})