import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AddToCartCard from '@/components/global/Cart/AddToCartCard'
import { RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const prescriptionPharmacies = [
    {
        title: "Southwood Pharmacy",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
    {
        title: "Afriglobal Pharmacy",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
    {
        title: "Edihchart Pharmacy",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
    {
        title: "Medplus Pharmacy",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
]

const PrescriptionPharmaciesTemplate = () => {
  return (
    <View style={styles.container}>
        {
            prescriptionPharmacies.map((item, i) => {
                return(
                    <AddToCartCard
                    key={i}
                    {...item}
                    type='drug'
                    />
                )
            })
        }
    </View>
  )
}

export default PrescriptionPharmaciesTemplate

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 100
    }
})