import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import TextBox from '@/components/global/TextBox'
import TextStyles from '@/constants/TextStyles'

const PatientDiagnosis = () => {
  return (
    <ScreenSection
    sectionTitle="Patient Diagnosis"
    titleStyles={{...TextStyles.BODY.LG, fontWeight: '700'}}
    containerStyles={{gap: 8}}
    >
        <TextBox
        text="Malaria Typhoid"
        />
    </ScreenSection>
  )
}

export default PatientDiagnosis