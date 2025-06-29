import { StyleSheet, View } from 'react-native'
import React from 'react'
import TestInfoAndPriceCard from '@/components/atoms/LabTests/TestInfoAndPriceCard';
import { router } from 'expo-router';
import ApplicationRoutes from '@/config/routes';
import { Colors } from '@/constants/Colors';

const labTests = [
  {
    id: '1',
    name: 'Complete Blood Count (CBC)',
    description: 'Measures overall health and detects various disorders like anemia and infection.',
    price: 5000,
  },
  {
    id: '2',
    name: 'Liver Function Test (LFT)',
    description: 'Assesses liver health and detects liver damage',
    price: 5000,
  },
  {
    id: '3',
    name: 'Kidney Function Test',
    description: 'Measures kidney performance and detects potential kidney diseases',
    price: 5000,
  },
  {
    id: '4',
    name: 'Blood Sugar Test',
    description: 'Measures blood glucose levels to check for diabetes',
    price: 5000,
  },
  {
    id: '5',
    name: 'Liver Function Test (LFT)',
    description: 'Assesses liver health and detects liver damage',
    price: 5000,
  },
]

interface AvailableTestsProps {
    showBookTest?: boolean;
}

const AvailableTests = ({ showBookTest = true }: AvailableTestsProps) => {
  return (
    <View style={styles.container}>
      {labTests.map((test) => (
        <TestInfoAndPriceCard
          key={test.id}
          title={test.name}
          description={test.description}
          price={test.price}
          textColor={Colors.light.text}
          priceColor={Colors.GREEN.ELEVEN}
          containerStyles={{
            backgroundColor: Colors.OTHERS.FALLING_SNOW,
            borderRadius: 8,
            padding: 15
          }}
          showBookTestBtn={showBookTest}
          onBookTest={() => router.push(ApplicationRoutes.LAB_TESTS.BOOK_TEST)}
        />
      ))}
    </View>
  )
}

export default AvailableTests

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 100,
    width: '100%'
  }
})