import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BookTestCard from '@/components/molecules/LabTests/BookTestCard'
import { RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const labs = [
    {
        title: "Medtrust Diagnostics",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.BOOK_TEST as RelativePathString
    },
    {
        title: "Healthplus Labs",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.BOOK_TEST as RelativePathString
    },
    {
        title: "Pathcare Nigeria",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.BOOK_TEST as RelativePathString
    },
    {
        title: "Primelabs Diagnostics",
        description: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
        starRating: 4.5,
        distance: 1.5,
        price: 5000,
        href: ApplicationRoutes.LAB_TESTS.BOOK_TEST as RelativePathString
    },
]

const LabsOfferingTestTemplate = () => {
  return (
    <View style={styles.container}>
        {
            labs.map((item, i) => {
                return(
                    <BookTestCard
                    key={i}
                    {...item}
                    />
                )
            })
        }
    </View>
  )
}

export default LabsOfferingTestTemplate

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 100
    }
})