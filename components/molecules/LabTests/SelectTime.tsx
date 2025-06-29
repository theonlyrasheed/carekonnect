import { StyleSheet, Text, View } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import { SingleLabTime } from '@/components/atoms/LabTests/SingleLabDate'
import type { ILabOpeningHours, ILabWorkingHours } from '@/interfaces/laboratory'
import { generateTimeSlots } from '@/utils/date'

const availableDates = [
    {
        date: '08:00AM'
    },
    {
        date: '09:00AM'
    },
    {
        date: '10:00AM'
    },
    {
        date: '10:30AM'
    },
    {
        date: '11:00AM'
    },
    {
        date: '11:30AM'
    },
]

const weekDays = ["Mon", "Tue", "Wed", "Thur", "Fri"]

const SelectTime = ({
    showHeader = true,
    selectedTime,
    setSelectedTime,
    workingHours,
    selectedDate
}: {
    showHeader?: boolean
    selectedTime: {time: string} | null
    setSelectedTime: Dispatch<SetStateAction<{ time: string; } | null>>
    workingHours: ILabOpeningHours
    selectedDate: {
        date: string
        day: string
    } | null
}) => {
    const weekDays = ["Mon", "Tue", "Wed", "Thur", "Fri"]
    function getOpeningHours() {
        if(weekDays.includes(selectedDate?.day as string)) {
            return workingHours?.weekdays
        }
        
        if(selectedDate?.day == "Sat") return workingHours?.saturdays
        if(selectedDate?.day == "Sun") return workingHours?.sundays
    }

    const [openingHours, setOpeningHours] = React.useState<ILabWorkingHours | null>(getOpeningHours() as ILabWorkingHours)
    
    React.useEffect(() => {
        
        setOpeningHours(getOpeningHours() as ILabWorkingHours)
    }, [selectedDate])
    console.log("openingHours: ", openingHours)

  return (
    <View style={styles.container}>
        {showHeader && <View style={styles.titleContainer}>
            <Text style={styles.title}>
                SelectTime
            </Text>
        </View>}

        {
            openingHours && (
                <View style={styles.contentContainer}>
                    {
                        generateTimeSlots(openingHours).map((time, i) => {
                            return(
                                <SingleLabTime
                                key={i}
                                {...time}
                                onPress={() => setSelectedTime(time)}
                                selected={selectedTime?.time == time.time}
                                />
                            )
                        })
                    }
                </View>
            )
        }
    </View>
  )
}

export default SelectTime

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
        justifyContent: 'flex-start',
        width: '100%',
        flexWrap: 'wrap',
        gap: 15
    },
})