import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'

const CoveredListItem = ({item}: {item: string}) => {
  return (
    <View style={styles.container}>
        <View style={styles.dot}/>
      <Text style={styles.text}>{item}</Text>
    </View>
  )
}

export default CoveredListItem

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        gap: 10
    },
    dot: {
        width: 3,
        height: 3,
        backgroundColor: "black",
        marginTop: 8
    },
    text: {
        ...TextStyles.BODY.MD,
        lineHeight: 20,
    }
})