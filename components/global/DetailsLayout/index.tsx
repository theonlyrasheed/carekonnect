import { StyleSheet, Text, TextStyle, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import DetailsLayoutItem from './DetailsLayoutItem'
import { formatFee } from '@/utils/currency'
import { camelToNormal } from '@/utils/general'


const DetailsLayout = ({
    items,
    extraStyles,
    showKeys = true,
    textRightStyles,
textLeftStyles
}: {
    items: {label: string, value: string | number}[]
    extraStyles?: object,
    showKeys?: boolean
  textRightStyles?: TextStyle;
  textLeftStyles?: TextStyle;
}) => {
  return (
    <View style={[styles.container, extraStyles]}>
        {
            items.map(({label, value}, i) => {
                if((label == "amount" || label == "price") && typeof value == "number") {
                    value = formatFee(value)
                }
                return (
                    <DetailsLayoutItem
                    key={i}
                    label={showKeys ? camelToNormal(label) : ""}
                    value={value}
    
                    textRightStyles={textRightStyles}
                    />
                )
            })
        }
    </View>
  )
}

export default DetailsLayout

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: Colors.OTHERS.FALLING_SNOW,
        padding: 16,
        gap: 12,
        borderRadius: 12
    }
})