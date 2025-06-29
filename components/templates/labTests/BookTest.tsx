import { StyleSheet, View } from 'react-native'
import React from 'react'
import GroupTestInfoAndPriceCards from '@/components/molecules/LabTests/GroupTestInfoAndPriceCards'
import { Colors } from '@/constants/Colors'
import ScheduleAppointment from '@/components/organisms/Appointments/Lab-tests/ScheduleAppointment'
import type { ILabTest } from '@/interfaces/laboratory'

const BookTestTemplate = ({
    homeCollection,
    test,
}: {
    homeCollection: boolean,
    test: ILabTest
}) => {

    const testData = [
        {
            title: test?.laboratoryDetails?.name,
            description: test?.description,
            price: test?.price
        },
        {
            title: "Additional Home Collection Fee",
            price: test?.homeCollectionFee
        }
    ]

  return (
    <View style={styles.container}>
        <GroupTestInfoAndPriceCards
        containerStyles={{backgroundColor: Colors.OTHERS.COPPER_PYRITE_GREEN}}
        testPriceData={testData}
        />

        <ScheduleAppointment
        homeCollection={!!test?.homeCollectionFee}
        workingHours={test?.laboratoryDetails?.openingHours}
        test={test}
        />
    </View>
  )
}

export default BookTestTemplate

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 32,
        marginBottom: 100
    }
})