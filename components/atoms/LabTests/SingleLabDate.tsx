import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'

type SingleLabDateProps = {
    time?: string
    date?: string
    day?: string
    onPress: () => void,
    selected: boolean
}

const SingleLabDate = ({
    date,
    day,
    onPress,
    selected
}: SingleLabDateProps) => {
  return (
    <TouchableOpacity style={[
        styles.container,
        selected && styles.selectedTime
        ]}
        onPress={onPress}>
        <Text style={styles.text}>{date}</Text>
        {day && <Text style={styles.text}>{day}</Text>}
    </TouchableOpacity>
  )
}

export const SingleLabTime = ({
    time,
    onPress,
    selected
}: SingleLabDateProps) => {
  return (
    <TouchableOpacity style={[
        styles.container,
        selected && styles.selectedTime
        ]}
        onPress={onPress}>
        {time && <Text style={styles.text}>{time}</Text>}
    </TouchableOpacity>
  )
}

export default SingleLabDate

const styles = StyleSheet.create({
    container: {
        height: 49,
        minWidth: 49,
        gap:5,
        backgroundColor: "#ffffff",
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 10
    },
    text: {
        ...TextStyles.BODY.SM,
        fontWeight: '500',
        textAlign: 'center'
    },
    selectedTime: {
        backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
        borderColor: "blue",
      },
})