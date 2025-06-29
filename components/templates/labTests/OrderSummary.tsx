import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TestInfoAndPriceCard from '@/components/atoms/LabTests/TestInfoAndPriceCard'
import { Colors } from '@/constants/Colors'
import Subtotal from '@/components/molecules/Cart/Subtotal'
import ApplicationRoutes from '@/config/routes'
import TextStyles from '@/constants/TextStyles'
import { Link, RelativePathString } from 'expo-router'
import OrderSummaryBottomButtons from '@/components/atoms/LabTests/OrderSummaryBottomButton'

const items = [
    {
        title: "Complete Blood Count (CBC)",
        description: "Measures overall health and detects various disorders like anaemia and infection",
        price: 7500,
        type: 'test',
    },
    {
        title: "Liver Function Test (LFT)",
        description: "Assesses liver health and detects liver damage",
        price: 7500,
        type: 'test',
    },
    {
        title: "Kidnet Function Test",
        description: "Measures overall health and detects various disorders like anaemia and infection",
        price: 7500,
        type: 'test',
    }
]

const OrderSummaryTemplate = () => {

  return (
    <View style={styles.container}>
        <View style={styles.itemsContainer}>
        {
            items?.map((item, i) => {
                return(
                    <TestInfoAndPriceCard
                    key={i}
                    {...item}
                    cancelButton
                    textColor={Colors.light.text}
                    containerStyles={{
                        backgroundColor: "#ffffff",
                        padding: 15,
                        borderRadius: 12
                    }}
                    />
                )
            })
        }

        <Subtotal subtotal={22500}/>

        <View style={styles.linkContainer}>
            <Link
            style={styles.editLink}
            href={ApplicationRoutes.LAB_TESTS.LAB_APPOINTMENTS_ORDER_SUMMARY as RelativePathString}>
            View Appointment Details
            </Link>
        </View>

        </View>

        <OrderSummaryBottomButtons/>
    </View>
  )
}

export default OrderSummaryTemplate

const styles = StyleSheet.create({
    container: {
        gap: 50,
        width: "100%",
        paddingHorizontal: 20,
        paddingBottom: 100
    },
    itemsContainer: {
        gap: 15,
        width: "100%",
    },
    linkContainer: {
        width: '100%',
        alignItems: 'flex-end'
    },
    editLink: {
        ...TextStyles.BODY.SM,
        fontWeight: '500',
        color: Colors.GREEN.EIGHT,
        textDecorationLine: 'underline'
    },
})