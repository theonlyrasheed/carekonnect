import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'

interface DeliveryStep {
  title: string;
  description: string;
  date: string;
  isCompleted: boolean;
  isLast?: boolean;
}

interface DeliveryTrackerProps {
  steps: DeliveryStep[];
}

const DeliveryTracker = ({ steps }: DeliveryTrackerProps) => {
  const DashedLine = ({ isCompleted }: { isCompleted: boolean }) => (
    <View style={styles.dashedLineContainer}>
      {[...Array(4)].map((_, i) => (
        <View
          key={i}
          style={[
            styles.dash,
            isCompleted ? styles.completedDash : styles.pendingDash
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery Details</Text>

      <View style={styles.timeline}>
        {steps.map((step, index) => (
          <View key={index} style={styles.stepContainer}>
            {/* Timeline indicator and dashed line */}
            <View style={styles.timelineColumn}>
              {step.isCompleted ? (
                <View style={styles.completedIndicator} />
              ) : (
                <View style={styles.pendingIndicator} />
              )}
              {!step.isLast && (
                <DashedLine isCompleted={step.isCompleted} />
              )}
            </View>

            {/* Step content */}
            <View style={styles.stepContent}>
              <Text style={[
                styles.stepTitle,
                step.isCompleted && styles.completedText
              ]}>
                {step.title}
              </Text>
              <Text style={[
                styles.stepDescription,
                step.isCompleted && styles.completedText
              ]}>
                {step.description}
              </Text>
              <Text style={[
                styles.stepDate,
                step.isCompleted && styles.completedText
              ]}>
                {step.date}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

export default DeliveryTracker

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    gap: 16,
  },
  title: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    fontWeight: '500',
  },
  timeline: {
    gap: 8,
  },
  stepContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineColumn: {
    alignItems: 'center',
    width: 24,
  },
  completedIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.GREEN.ELEVEN,
    borderWidth: 5,
    borderColor: Colors.GREEN.TWO,
  },
  pendingIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.OTHERS.PENDING_CIRCLE,
  },
  dashedLineContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingVertical: 8,
  },
  dash: {
    width: 1,
    height: 8,
    marginVertical: 2,
  },
  pendingDash: {
    backgroundColor: Colors.OTHERS.PENDING_CIRCLE,
  },
  completedDash: {
    backgroundColor: Colors.GREEN.ELEVEN,
  },
  stepContent: {
    flex: 1,
    gap: 4,
    paddingBottom: 16,
  },
  stepTitle: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.PENDING_TEXT,
    fontWeight: '500',
  },
  completedText: {
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  stepDescription: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.PENDING_TEXT,
  },
  stepDate: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.PENDING_TEXT,
  },
})
