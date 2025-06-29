import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SettingsHistoryCard from '@/components/misc/SettingsHistoryCard'
import { router, Href, RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const labTests = [
    {
        testName: "Complete Blood Count (CBC)",
        lab: "Medtrust Diagnostics",
        date: "Nov 3, 2024",
        status: "Completed"
    },
    {
        testName: "Blood sugar test",
        lab: "Medtrust Diagnostics",
        date: "Nov 3, 2024",
        status: "Completed"
    },
    {
        testName: "Kidney Function Test",
        lab: "Medtrust Diagnostics",
        date: "Nov 3, 2024",
        status: "Completed"
    },
    {
        testName: "Liver Function Test",
        lab: "Medtrust Diagnostics",
        date: "Nov 3, 2024",
        status: "Completed"
    },
]

const LabTests = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <View style={styles.container}>
            {
                labTests.map((test, i) => (
                    <SettingsHistoryCard
                    key={i}
                    {...test}
                    extraStyles={{marginTop: 0}}
                    onPress={() => router.push(ApplicationRoutes.LAB_TESTS.LAB_TEST_DETAILS as RelativePathString)}
                    />
                ))
            }
        </View>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default LabTests

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 100
  },
})