import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import { Colors } from '@/constants/Colors'
import TextBox from '@/components/global/TextBox'
import TextStyles from '@/constants/TextStyles'

const DoctorsComment = () => {
  return (
    <ScreenSection
    sectionTitle="Doctor's comment"
    titleStyles={{...TextStyles.BODY.LG, fontWeight: '700'}}
    containerStyles={{gap: 8}}
    >
        <TextBox
        text="Patient presented with symptoms of mild fever and persistent cough. Based on the examination, it appears to be a viral infection. Advised rest, increased fluid intake, and prescribed Paracetamol for fever management. If symptoms persist beyond 5 days or worsen, consider follow-up for further evaluation. No immediate concerns but recommend monitoring temperature daily."
        />
    </ScreenSection>
  )
}

export default DoctorsComment