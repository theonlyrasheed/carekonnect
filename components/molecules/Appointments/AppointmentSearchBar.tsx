import SearchInput from "@/components/global/Inputs/SearchInput";

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AppointmentSearchBar = () => {
  return (
    <View>
      <SearchInput
      placeholder="Search for appointments"
      />
    </View>
  )
}

export default AppointmentSearchBar

const styles = StyleSheet.create({})