import { StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import DrugInfoTemplate from '@/components/templates/pharmacy/DrugInfo'

const MyPrescriptions = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <DrugInfoTemplate
            type="prescription"
            medicineName="Melatonin"
            description="Natural Sleep Aid"
            price={300}
            numInStock={8}
            />
        </ScrollView>
    </CustomSafeArea>
  )
}

export default MyPrescriptions

const styles = StyleSheet.create({})