import { StyleSheet, Text, View } from 'react-native'
import React, { ReactNode } from 'react'
import { Colors } from '@/constants/Colors'

const StatusBadge = ({
  backgroundColor,
  text,
  icon,
  textColor = Colors.dark.text,
  extraStyles
}: {
  backgroundColor?: string
  text: string
  icon?: ReactNode
  textColor?: string
  extraStyles?: object
}) => {
  return (
    <View style={[styles.status, {backgroundColor}, extraStyles]}>
      {icon}
      <Text style={[styles.text, {color: textColor}]}>
        {text}
      </Text>
    </View>
  )
}

export default StatusBadge

const styles = StyleSheet.create({
    status: {
        marginLeft: "auto",
        backgroundColor: Colors.OTHERS.COLD_BLOODED,
        borderRadius: 8,
        paddingVertical: 2,
        paddingHorizontal: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: 'center',
        gap: 4,
        minWidth: 74,
        height: 22
    },
    text: {
      fontSize: 10,
      color: Colors.light.text
    }
})