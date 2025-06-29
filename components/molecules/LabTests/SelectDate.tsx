import { StyleSheet, Text, View, Pressable } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import AntDesign from '@expo/vector-icons/AntDesign';
import SingleLabDate from '@/components/atoms/LabTests/SingleLabDate'
import { ILabOpeningHours } from '@/interfaces/laboratory';
import { getNext7Days } from '@/utils/date';

const SelectDate = ({
    workingHours,
    selectedDate,
    setSelectedDate
}: {
    workingHours: ILabOpeningHours,
    selectedDate: {
        date: string
        day: string
    } | null
    setSelectedDate: Dispatch<SetStateAction<{
        date: string
        day: string
    } | null>>
}) => {
    console.log("workingHours: ", workingHours)
  return (
    <View style={styles.container}>
        <View style={styles.titleContainer}>
            <Text style={styles.title}>
                Select Date
            </Text>

            {/* <View style={styles.monthSelectorContainer}>
                <Text style={styles.month}>
                    Nov. 2024
                </Text>

                <Pressable style={{padding: 2}}>
                    <AntDesign name="caretdown" size={14} color={Colors.light.text} />
                </Pressable>
            </View> */}
        </View>

        <View style={styles.contentContainer}>
            {
                getNext7Days().map((date, i) => {
                    if(!workingHours?.saturdays && date?.day == "Sat") return
                    if(!workingHours?.sundays && date?.day == "Sun") return
                    return(
                        <SingleLabDate
                        key={i}
                        {...date}
                        selected={selectedDate?.day == date?.day && selectedDate?.date == date?.date}
                        onPress={() => setSelectedDate(date)}
                        />
                    )
                })
            }
        </View>
    </View>
  )
}

export default SelectDate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 16,
        alignItems: 'flex-start',
        justifyContent: 'flex-start'
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%'
    },
    title: {
        ...TextStyles.BODY.LG,
        fontWeight: '600',
        color: Colors.light.text
    },
    monthSelectorContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 3
    },
    month: {
      ...TextStyles.BODY.SM,
      fontWeight: '500'
    },
    contentContainer: {
        minWidth: '100%',
        maxWidth: '100%',
        overflow: 'scroll',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%'
    }
})