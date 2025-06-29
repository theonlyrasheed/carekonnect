import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DetailsLayout from '@/components/global/DetailsLayout'
import { Colors } from '@/constants/Colors'

const DeliveryCostDetails = ({items}: {items: {label:string, value:string}[]}) => {
  return (
    <DetailsLayout
    items={items}
    extraStyles={{backgroundColor: Colors.OTHERS.GREAT_JOY}}
    />
  )
}

export default DeliveryCostDetails

const styles = StyleSheet.create({})