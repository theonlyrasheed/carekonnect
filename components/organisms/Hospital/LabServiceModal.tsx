import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomModal from '@/components/global/CustomModal'
import DescriptiveArrowNavigator from '@/components/global/DescriptiveArrowNavigator'
import { Colors } from '@/constants/Colors'
import ApplicationRoutes from '@/config/routes'
import LabIcon from '@/assets/icons/Lab'
import TimerIcon from '@/assets/icons/Timer'
import { RelativePathString } from 'expo-router'

const LabServiceModal = ({
    isVisible,
    onClose
}: {
    isVisible: boolean
    onClose: () => void
}) => {
  return (
    <CustomModal
      isVisible={isVisible}
      onClose={onClose}
      extraStyles={{height: '40%'}}
    >
      <View style={styles.container}>
        <DescriptiveArrowNavigator
          iconSvg={<LabIcon />}
          title="Search for lab tests"
          description="Search for lab tests and book for a test"
          href={ApplicationRoutes.HOSPITALS.LAB.INDEX as RelativePathString}
          containerStyles={styles.item}
        />

        <DescriptiveArrowNavigator
          iconSvg={<TimerIcon />}
          title="Lab History"
          description="View all your lab history and results"
          href={ApplicationRoutes.HOSPITALS.LAB.HISTORY as RelativePathString}
          containerStyles={styles.item}
        />
      </View>
    </CustomModal>
  )
}

export default LabServiceModal

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.light.background,
        borderRadius: 12,
        padding: 16,
        gap: 24,
        width: '100%',
    },
    item: {backgroundColor: Colors.light.background}
})