import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'

const TestResultCard = ({
    resultText
}: {
    resultText: string
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.resultText}>
        Result Summary: {resultText}
      </Text>

      <TopLeftCircle/>
      <BottomLeftCircle/>
    </View>
  )
}

const TopLeftCircle = () => (
    <View style={styles.topLeftCircle}/>
)

const BottomLeftCircle = () => (
    <View style={styles.bottomLeftCircle}/>
)

export default TestResultCard

const styles = StyleSheet.create({
    container: {
        width: '100%',
        minHeight: 116,
        backgroundColor: Colors.OTHERS.COPPER_PYRITE_GREEN,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        borderRadius: 12,
        overflow: "hidden",
        padding: 20
    },
    resultText: {
        ...TextStyles.BODY.LG,
        fontWeight: '600',
        lineHeight: 26,
        color: "#ffffff",
        textAlign: 'center'
    },
    topLeftCircle: {
        backgroundColor: Colors.OTHERS.SILENT_STORM,
        borderRadius: 50,
        height: 120,
        width: 120,
        position: 'absolute',
        top: -89,
        left: 271,
    },
    bottomLeftCircle: {
        backgroundColor: Colors.OTHERS.NATURE_SURROUNDS,
        borderRadius: 50,
        height: 120,
        width: 120,
        position: 'absolute',
        top: 90,
        left: 264
    },
})