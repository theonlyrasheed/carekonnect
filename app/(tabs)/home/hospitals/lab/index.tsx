import { StyleSheet, View } from 'react-native'
import React from 'react'
import SearchInput from '@/components/global/Inputs/SearchInput'
import { Colors } from '@/constants/Colors'
import AvailableTests from '@/components/templates/Hospital/Lab/AvailableTests'

const LabTests = () => {
  return (
    <View style={styles.container}>
      <SearchInput 
        placeholder="Search for labs"
        wrapperStyle={styles.searchContainer}
      />
      <AvailableTests showBookTest />
    </View>
  )
}

export default LabTests

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    gap: 16,
    paddingHorizontal: 20,
  },
  searchContainer: {
    marginTop: 16,
  }
})