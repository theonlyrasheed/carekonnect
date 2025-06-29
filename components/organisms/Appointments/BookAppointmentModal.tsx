import { StyleSheet, View } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import CustomModal from "@/components/global/CustomModal"
import DescriptiveArrowNavigator from '@/components/global/DescriptiveArrowNavigator'
import { RelativePathString } from 'expo-router'
import { appointmentBookingOptions } from '@/store/screens/appointments/bookingOptions'

const BookAppointmentModal = ({
    isOpen,
    setIsOpen,
  }: {
    isOpen: boolean
    setIsOpen: Dispatch<SetStateAction<boolean>>
  }) => {
  return (
    <CustomModal
    isVisible={isOpen}
    onClose={() => {
        setIsOpen(false);
    }}
    extraStyles={{ height: "55%" }}
    >
        <View style={styles.content}>
            {
                appointmentBookingOptions.map((option, i) => (
                    <DescriptiveArrowNavigator
                    key={i}
                    title={option.title}
                    description={option.description}
                    href={option.href as RelativePathString}
                    iconSvg={option.iconSvg}
                    />
                ))
            }
        </View>
    </CustomModal>
  )
}

export default BookAppointmentModal

const styles = StyleSheet.create({
    content: {
        width: '100%',
        gap: 16,
        paddingHorizontal: 20
    }
})