import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DetailsLayout from '@/components/global/DetailsLayout'

const DeliveryCustomerDetails = ({items}: {items: {label:string, value:string}[]}) => {
  return (
    <DetailsLayout
    items={items}
    extraStyles={{backgroundColor: "#ffffff", marginBottom: 20}}
    />
  )
}

export default DeliveryCustomerDetails

const styles = StyleSheet.create({})