import { StyleSheet, View, ScrollView } from 'react-native'
import React from 'react'
import SearchInput from '@/components/global/Inputs/SearchInput'
import AddToCartCard from '@/components/global/Cart/AddToCartCard'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'

export const prescriptionPharmacies = [
    {
        title: "Melatonin",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
    {
        title: "Panadol",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
    {
        title: "Panadol",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
    {
        title: "Cough Syrup",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        imageSource: require("@/assets/images/pharmacy/red-seal.png"),
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString
    },
]

const DrugsAndSearch = () => {
  return (
    <View style={styles.container}>
        <SearchInput placeholder="Search for Drugs"/>
        <ScrollView>
            <View style={styles.pharmaciesContainer}>
                {
                    prescriptionPharmacies.map((drug, i) => {
                        return(
                            <AddToCartCard
                            key={i}
                            {...drug}
                            type='drug'
                            />
                        )
                    })
                }
            </View>
        </ScrollView>
    </View>
  )
}

export default DrugsAndSearch

const styles = StyleSheet.create({
    container: {
        gap: 20,
        width: '100%'
    },
    pharmaciesContainer: {
        flexDirection: 'row',
        gap: 20,
        width: '100%',
        flexWrap: 'wrap',
        justifyContent: 'center'
    }
})