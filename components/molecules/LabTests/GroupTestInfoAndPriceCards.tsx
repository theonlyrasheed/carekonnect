import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TestInfoAndPriceCard from '@/components/atoms/LabTests/TestInfoAndPriceCard'

const GroupTestInfoAndPriceCards = ({
    testPriceData,
    containerStyles
}: {
    testPriceData: {
        title: string
        description?: string
        price: number | null
    }[]
    containerStyles: object
}) => {
  return (
    <View style={[styles.container, containerStyles]}>
        {
            testPriceData?.map((test, i) => {
                if(!test?.price) return
                return(
                    <TestInfoAndPriceCard { ...test} key={i} />
                )
            })
        }
    </View>
  )
}

export default GroupTestInfoAndPriceCards

const styles = StyleSheet.create({
    container: {
        borderRadius: 8,
        padding: 20,
        width: '100%'
    }
})