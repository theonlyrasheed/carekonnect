import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BenefitCard from '@/components/atoms/Benefits/BenefitCard'

const items = [
    {
        text: "Ade",
        date: "12/11/24"
    },
    {
        text: "Ade",
        date: "12/11/24"
    },
    {
        text: "Ade",
        date: "12/11/24"
    },
    {
        text: "Ade",
        date: "12/11/24"
    },
]

const BenefitsApprovedList = () => {
  return (
    <View style={styles.container}>
      {
        items.map((item, i) => {
            return(
                <BenefitCard
                text={item.text}
                date={item.date}
                status={"Approved" as "Approved" | "Approval in progress" | "Request Approval"}
                type="approved"
                key={i}
                textContainerStyles={{width: "70%"}}
                />
            )
        })
      }
    </View>
  )
}

export default BenefitsApprovedList

const styles = StyleSheet.create({
    container: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 12
    }
})