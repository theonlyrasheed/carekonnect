import { StyleSheet, Text, View, KeyboardAvoidingView } from 'react-native'
import React from 'react'
import DynamicField from '@/components/global/Inputs'

const HomeCollectionAddressInput = ({
    onChange,
    value,
    errorMessage
}: {
    onChange: (text: string) => void
    value: string
    errorMessage?: string
}) => {
  return (
    <KeyboardAvoidingView style={{width: '100%'}}>
      <DynamicField
      name="home_address"
      type="text"
      keyboardType="default"
      label="Enter Home Address"
      onChangeText={onChange}
      value={value}
      onBlur={() => {}}
      showIcon="address"
      error={errorMessage}
      />
    </KeyboardAvoidingView>
  )
}

export default HomeCollectionAddressInput

const styles = StyleSheet.create({})