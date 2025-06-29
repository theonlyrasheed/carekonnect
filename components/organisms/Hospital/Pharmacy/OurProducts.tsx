import { StyleSheet, View } from 'react-native'
import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import SearchInput from '@/components/global/Inputs/SearchInput'
import AddToCartCard from '@/components/global/Cart/AddToCartCard'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'
import TextStyles from '@/constants/TextStyles'

const drugs = [
    {
        imageSource: require("@/assets/images/prescription/medicine.png"),
        title: "Melatonin",
        description: "Analgetic/Anti inflammatory/Muscular Pain T...",
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString,
        type: 'drug',
    },
    {
        imageSource: require("@/assets/images/prescription/medicine.png"),
        title: "Melatonin",
        description: "Analgetic/Anti inflammatory/Muscular Pain T...",
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString,
        type: 'drug',
    },
    {
        imageSource: require("@/assets/images/prescription/medicine.png"),
        title: "Melatonin",
        description: "Analgetic/Anti inflammatory/Muscular Pain T...",
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString,
        type: 'drug',
    },
    {
        imageSource: require("@/assets/images/prescription/medicine.png"),
        title: "Melatonin",
        description: "Analgetic/Anti inflammatory/Muscular Pain T...",
        href: ApplicationRoutes.PHARMACIES.SINGLE_DRUG_INFO as RelativePathString,
        type: 'drug',
    },
]

const OurProducts = () => {
  return (
    <ScreenSection
    sectionTitle='Out Products'
    titleStyles={{...TextStyles.BODY.LG, fontWeight: '700'}}
    >
        <View style={styles.container}>
            <SearchInput/>
            <View style={styles.drugsContainer}>
                {
                    drugs?.map((drug, i) => {
                        return(
                            <AddToCartCard
                            key={i}
                            {...drug}
                            type={drug.type as "drug"}
                            buttonStyle={{width: 83}}
                            />
                        )
                    })
                }
            </View>
        </View>
    </ScreenSection>
  )
}

export default OurProducts

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 20
    },
    drugsContainer: {
        gap: 16,
        width: '100%'
    }
})