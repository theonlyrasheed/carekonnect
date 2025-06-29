import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '@/constants/Colors'
import TopNavigation from '@/components/navigation/TopNavTabs'
import SearchInput from '@/components/global/Inputs/SearchInput'
import SettingsHistoryCard from '@/components/misc/SettingsHistoryCard'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const tabs = ["Results Ready", "Pending", "Completed"]

const labTests = {
  resultsReady: [
    {
      testName: "Blood Sugar Test",
      lab: "MedTrust Diagnostics",
      date: "Nov 3, 2024",
      status: "Results Ready"
    },
    {
      testName: "Liver Function Test (LFT)",
      lab: "MedTrust Diagnostics",
      date: "Nov 3, 2024",
      status: "Results Ready"
    },
  ],
  pending: [
    {
      testName: "Complete Blood Count",
      lab: "MedTrust Diagnostics",
      date: "Nov 5, 2024",
      status: "Pending"
    },
    {
      testName: "Kidney Function Test",
      lab: "MedTrust Diagnostics",
      date: "Nov 5, 2024",
      status: "Pending"
    },
  ],
  completed: [
    {
      testName: "Cholesterol Test",
      lab: "MedTrust Diagnostics",
      date: "Oct 28, 2024",
      status: "Completed"
    },
    {
      testName: "Blood Sugar Test",
      lab: "MedTrust Diagnostics",
      date: "Oct 25, 2024",
      status: "Completed"
    },
  ]
}

const HospitalLabHistoryTemplate = () => {
  const [activeTab, setActiveTab] = useState(tabs[0])
  const [searchQuery, setSearchQuery] = useState("")

  const renderContent = () => {
    let currentTests: any[] = []
    
    switch(activeTab) {
      case "Results Ready":
        currentTests = labTests.resultsReady
        break
      case "Pending":
        currentTests = labTests.pending
        break
      case "Completed":
        currentTests = labTests.completed
        break
      default:
        currentTests = []
    }

    return currentTests.map((test, index) => (
      <SettingsHistoryCard
        key={index}
        testName={test.testName}
        lab={test.lab}
        date={test.date}
        status={test.status}
        extraStyles={styles.card}
        onPress={() => {
          router.push(ApplicationRoutes.HOSPITALS.LAB.SINGLE_LAB_HISTORY_TEST)
        }}
      />
    ))
  }

  return (
    <View style={styles.container}>
      <SearchInput 
        placeholder="Search for appointments"
        value={searchQuery}
        wrapperStyle={styles.searchInput}
      />

      <TopNavigation
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        wrapperStyle={styles.tabsContainer}
      >
        <View style={styles.contentContainer}>
          {renderContent()}
        </View>
      </TopNavigation>
    </View>
  )
}

export default HospitalLabHistoryTemplate

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingHorizontal: 16,
  },
  searchInput: {
    marginTop: 16,
    marginBottom: 16,
  },
  tabsContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 16,
    gap: 8,
  },
  card: {
    marginTop: 0,
    borderWidth: 0,
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
  }
})