import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'
import ResultAnalysis from '@/components/organisms/Hospital/Lab/ResultAnalysis'
import Button from '@/components/global/Button'
import { Colors } from '@/constants/Colors'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const TestResultTemplate = () => {
  return (
    <View style={styles.container}>
        <View style={styles.resultSummaryBox}>
            <Text style={styles.summaryText}>
            Result Summary: All CBC levels within the normal range. No abnormalities detected
            </Text>
        </View>

        <ResultAnalysis/>

        <Button
        text='Download Result'
        onPress={() => router.push(ApplicationRoutes.HOSPITALS.LAB.DOWNLOAD_SUCCESS)}
        />
    </View>
  )
}

export default TestResultTemplate

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 28,
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    resultSummaryBox: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        width: "100%",
        backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
        borderRadius: 8
    },
    summaryText: {
        ...TextStyles.BODY.MD,
        fontWeight: '500'
    }
})