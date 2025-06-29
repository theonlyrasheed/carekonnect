import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DescriptiveArrowNavigator from '@/components/global/DescriptiveArrowNavigator'
import { Colors } from '@/constants/Colors'
import { RelativePathString } from 'expo-router'

const LabTestsList = ({
    tests
}: {
    tests: {
        title: string,
        href?: RelativePathString
    }[]
}) => {
  return (
    <View style={styles.container}>
        {
            tests.map((test, i) => {
                return (
                    <DescriptiveArrowNavigator
                    key={i}
                    title={test.title}
                    href={test.href}
                    titleStyles={styles.titleStyles}
                    descriptionStyles={styles.descriptionStyles}
                    arrowColor="#ffffff"
                    containerStyles={
                        i < tests.length - 1 ? {borderBottomWidth: 1, borderColor: Colors.OTHERS.NATURE_SURROUNDS} : {}
                    }
                    />
                )
            })
        }
    </View>
  )
}

export default LabTestsList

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