import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import SearchInput from '@/components/global/Inputs/SearchInput'
import ExpertsCard from '@/components/molecules/Doctors/ExpertsCard'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'
import AddToCartCard from '@/components/global/Cart/AddToCartCard'

const tests = [
    {
        title: "Complete Blood Test (CBC)",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.SINGLE_LAB_TESTS as RelativePathString
    },
    {
        title: "Liver Function Test (LFT)",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.SINGLE_LAB_TESTS as RelativePathString
    },
    {
        title: "Kidney Function Test",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.SINGLE_LAB_TESTS as RelativePathString
    },
    {
        title: "Blood Sugar Test",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.SINGLE_LAB_TESTS as RelativePathString
    },
]

const LabsTestsAndSearch = () => {
  return (
    <View style={styles.container}>
        <SearchInput placeholder="Search for Labs Tests"/>
        <ScrollView>
            <View style={styles.pharmaciesContainer}>
                {
                    tests.map((item, i) => {
                        return(
                            <AddToCartCard
                            key={i}
                            {...item}
                            type="test"
                            />
                        )
                    })
                }
            </View>
        </ScrollView>
    </View>
  )
}

export default LabsTestsAndSearch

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