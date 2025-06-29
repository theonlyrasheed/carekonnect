import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import RateCard from '../Doctors/RateCard'

type HospitalStatsProps = {
    yearNum: number
    patientNum: number
    reviewNum: number
}

const HospitalStats = ({
    yearNum = 0,
    patientNum = 0,
    reviewNum = 0
}: HospitalStatsProps) => {
  return (
    <View style={styles.rateCards}>
            <RateCard
              title={
                (yearNum) +
                " Years+"
              }
              subTitle="In Service"
              variant="green"
              wrapperStyle={styles.rateCard}
            />
            <RateCard
              title={(patientNum) + "+"}
              subTitle="Patients"
              variant="lightGreen"
              wrapperStyle={styles.rateCard}
            />
            <RateCard
              title={(reviewNum) + "+"}
              subTitle="Reviews"
              variant="blue"
              wrapperStyle={styles.rateCard}
            />
          </View>
  )
}

export default HospitalStats

const styles = StyleSheet.create({
    rateCards: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 20,
        marginBottom: 28,
        maxWidth: "100%",
      },
      rateCard: {
        width: "32%",
      },
})