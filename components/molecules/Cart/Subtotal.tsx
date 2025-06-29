import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import { formatFee } from '@/utils/currency'

const Subtotal = ({subtotal}: {subtotal: number}) => {
  return (
    <View style={styles.container}>
        <Text style={styles.subtotalText}>
            Subtotal
        </Text>

        <Text style={styles.subtotalNumber}>
            {formatFee(subtotal)}
        </Text>
    </View>
  )
}

export default Subtotal

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: "space-between",
        borderRadius: 12,
        padding: 16,
        backgroundColor: Colors.OTHERS.GREAT_JOY
    },
    subtotalText: {
        ...TextStyles.BODY.MD,
        fontWeight: '500'
    },
    subtotalNumber: {
        ...TextStyles.BODY.XL,
        fontWeight: '700'
    }
})