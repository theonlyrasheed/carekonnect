import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Button from '@/components/global/Button'
import TestResultCard from '@/components/molecules/LabTests/ResultCard'
import { Href, RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const ResultTemplate = () => {
  return (
    <View style={styles.container}>
        <TestResultCard
        resultText='All CBC levels within the normal range. No abnormalities detected'
        />

        <Button
        text='Download Result'
        onPress={() => router.push(ApplicationRoutes.LAB_TESTS.DOWNLOAD_SUCCESS as RelativePathString)}
        />
    </View>
  )
}

export default ResultTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 60,
        flex: 1,
        marginBottom: 100
    }
})