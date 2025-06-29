import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from "@/components/CustomSafeArea";
import MedicineCartTemplate from '@/components/templates/Cart/MedicineCart';

const index = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <MedicineCartTemplate/>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default index

const styles = StyleSheet.create({})