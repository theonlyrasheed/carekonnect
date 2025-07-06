import { View, Text } from 'react-native'
import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'

const PatientMedicalHistory = () => {
  return (
    <View>
         <ScreenSection
      sectionTitle={result?.data ? "Patients" : ""}
      link={{
        text: result?.data ? "View All" : "",
        href: APP_ROUTES.PATIENTS.ALL_PATIENTS,
      }}
    ></ScreenSection>
    </View>
  )
}

export default PatientMedicalHistory