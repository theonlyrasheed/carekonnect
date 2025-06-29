import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import DetailsLayout from '@/components/global/DetailsLayout'
import TextStyles from '@/constants/TextStyles'

const firstItems = [
    {
        label: "Parameter",
        value: "White Blood Cells"
    },
    {
        label: "Result",
        value: "5000, /ul"
    },
    {
        label: "Result",
        value: "4500 - 11000, /ul"
    },
    {
        label: "Status",
        value: "Normal"
    }
]

const secondItems = [
    {
        label: "Parameter",
        value: "Red Blood Cells"
    },
    {
        label: "Result",
        value: "4.7million, /ul"
    },
    {
        label: "Result",
        value: "4.2 - 5.9, /ul"
    },
    {
        label: "Status",
        value: "Normal"
    }
]

const ResultAnalysis = () => {
  return (
    <View style={styles.container}>
      <ScreenSection
      sectionTitle='Result Analysis'
      titleStyles={{...TextStyles.BODY.LG, fontWeight: '700'}}
      >
        <View style={styles.detailsContainer}>
            <DetailsLayout items={firstItems}/>
            <DetailsLayout items={secondItems}/>
        </View>
      </ScreenSection>
    </View>
  )
}

export default ResultAnalysis

const styles = StyleSheet.create({
    container: {
        width: "100%"
    },
    detailsContainer: {
        width: '100%',
        gap: 12
    }
})