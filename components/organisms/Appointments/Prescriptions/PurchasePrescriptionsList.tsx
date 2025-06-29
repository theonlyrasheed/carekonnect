import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DescriptiveArrowNavigator from '@/components/global/DescriptiveArrowNavigator'
import { Colors } from '@/constants/Colors'
import { RelativePathString } from 'expo-router'

const PurchasePrescriptionsList = ({
    prescriptions
}: {
    prescriptions: {
        title: string,
        description: string
        href?: RelativePathString
    }[]
}) => {
  return (
    <View style={styles.container}>
        {
            prescriptions.map((prescription, i) => {
                return (
                    <DescriptiveArrowNavigator
                    key={i}
                    title={prescription.title}
                    description={prescription.description}
                    href={prescription.href}
                    titleStyles={styles.titleStyles}
                    descriptionStyles={styles.descriptionStyles}
                    arrowColor="#ffffff"
                    />
                )
            })
        }
    </View>
  )
}

export default PurchasePrescriptionsList

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: Colors.OTHERS.COPPER_PYRITE_GREEN,
        padding: 16,
        gap: 12,
        borderRadius: 12
    },
    titleStyles: {
        color: "#ffffff"
    },
    descriptionStyles: {
        color: Colors.OTHERS.BASILISK_LIZARD
    }
})