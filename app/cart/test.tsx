import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from "@/components/CustomSafeArea";
import TestCartTemplate from '@/components/templates/Cart/TestCart';

const TestsCart = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <TestCartTemplate/>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default TestsCart

const styles = StyleSheet.create({})