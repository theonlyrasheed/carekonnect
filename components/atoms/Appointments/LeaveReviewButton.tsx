import { StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useState } from 'react'
import Button from '@/components/global/Button'
import TextStyles from '@/constants/TextStyles'
import ReviewModal from '@/components/organisms/Appointments/ReviewModal'
import { useFocusEffect } from 'expo-router'

const LeaveReviewButton = () => {
    const [isReviewFormModalOpen, setisReviewFormModalOpen] = useState(false)

    useFocusEffect(
        useCallback(() => {
          // This effect runs when the screen comes into focus
          setisReviewFormModalOpen(false);
          return () => {
            // This runs when the screen goes out of focus
            setisReviewFormModalOpen(false);
          };
        }, [])
      );
      
  return (
    <View style={styles.container}>
        <Text style={styles.text}>
            How was your experience during your appointment? We'd love to hear your feedback!
        </Text>
        <Button
        text="Leave a Review"
        extraStyles={{width: '100%'}}
        onPress={() => setisReviewFormModalOpen(true)}
        />

        <ReviewModal
        isOpen={isReviewFormModalOpen}
        setIsOpen={setisReviewFormModalOpen}
        />
    </View>
  )
}

export default LeaveReviewButton

const styles = StyleSheet.create({
    container: {
        gap: 8,
        alignItems: 'center',
        padding: 20,
        marginBottom: 100
    },
    text: {
        ...TextStyles.BODY.MD,
        fontWeight: '500',
        textAlign: 'center'
    }
})