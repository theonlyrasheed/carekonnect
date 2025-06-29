import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ServiceCredit from '@/components/molecules/benefits/ServiceCredit'
import SearchInput from '@/components/global/Inputs/SearchInput'
import HealthBenefitTabs from '@/components/organisms/benefits/BenefitTabs'

const HealthBenefitsTemplate = () => {
    const [activeTab, setActiveTab] = React.useState("Covered")
  return (
    <View style={styles.container}>
      <ServiceCredit price={750000}/>
      <SearchInput placeholder='Search'/>
      <HealthBenefitTabs
      tabs={["Covered", "Not Covered", "Approved"]}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      refresh={<View/>}
      />
    </View>
  )
}

export default HealthBenefitsTemplate

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 24,
        justifyContent: "flex-start",
        paddingHorizontal: 20
      },
})