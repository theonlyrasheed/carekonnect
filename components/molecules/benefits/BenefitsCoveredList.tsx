import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CoveredListItem from '@/components/atoms/Benefits/CoveredListItem'

const items = [
    "Consultation",
    "Urologist",
    "Neurologist",
    "Free chat with qualified and satisfied doctors when in need of care",
    "Free telemedicine app with details of all covered benefits on the scheme",
    "Routine Blood Testing (CBC, Liver Function Tests)",
    "Cardiovascular screening",
    "Pre-employment and Routine checkups"
]

const BenefitsCoveredList = () => {
  return (
    <View style={styles.container}>
      {
        items?.map((item, i) => {
            return(
                <CoveredListItem item={item} key={i}/>
            )
        })
      }
    </View>
  )
}

export default BenefitsCoveredList

const styles = StyleSheet.create({
  container: {
    gap: 8
  }
})