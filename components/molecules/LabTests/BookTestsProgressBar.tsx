import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'

interface BookTestsProgressBarProps {
  totalSteps: number;
  currentStep: number;
}

const BookTestsProgressBar = ({ 
  totalSteps, 
  currentStep,
}: BookTestsProgressBarProps) => {
  // Calculate progress percentage
  const progress = (currentStep / totalSteps) * 100;
  
  return (
    <View style={styles.container}>
      {/* Background bar */}
      <View style={[styles.progressBackground, { width: '100%' }]}>
        {/* Active progress bar */}
        <View 
          style={[
            styles.progressFill, 
            { 
              width: `${progress}%`,
            }
          ]} 
        />
      </View>
    </View>
  )
}

export default BookTestsProgressBar

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: 8,
        marginVertical: 10
    },
    progressBackground: {
        height: 4,
        backgroundColor: Colors.GREEN.TWO, // Light green background
        borderRadius: 8,
        overflow: 'hidden', // Important for rounded corners
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.GREEN.EIGHT, // Darker green for progress
        borderRadius: 8,
    },
})