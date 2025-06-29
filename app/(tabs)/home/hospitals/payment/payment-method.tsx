import { StyleSheet, View, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PaymentMethodsNew from '@/components/templates/Payment/PaymentMethods'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString, useLocalSearchParams } from 'expo-router'
import { IPaymentType } from '@/interfaces/payment'

const HospitalAppointmentPaymentMethod = () => {
  const { appointmentId } = useLocalSearchParams()
  
  const paymentConfig = {
    type: "appointment" as IPaymentType,
    entityId: (appointmentId as string) || "",
  }

  const navigationOptions = {
    creditCard: ApplicationRoutes.HOSPITALS.PAYMENT.CARD_DETAILS as RelativePathString,
    hmo: ApplicationRoutes.HOSPITALS.PAYMENT.CONFIRM_HMO_STATUS as RelativePathString,
  }

  return (
    <CustomSafeArea>
        <ScrollView>
            <View style={styles.container}>
                <PaymentMethodsNew
                  paymentConfig={paymentConfig}
                  navigationOptions={navigationOptions}
                />
            </View>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalAppointmentPaymentMethod

const styles = StyleSheet.create({
    container: {
        paddingBottom: 100
    }
})