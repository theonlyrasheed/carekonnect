import { StyleSheet, View } from 'react-native'
import React from 'react'
import OrderDetails from '@/components/organisms/Order/OrderDetails'
import DeliveryTracker from '@/components/organisms/Order/DeliveryTracker'
import { fetchOrderById } from '@/services/order.service'
import { useQuery } from '@tanstack/react-query'
import { useLocalSearchParams } from 'expo-router'
import { formatDate } from '@/utils/date'

const TrackOrderTemplate = () => {
  const { id } = useLocalSearchParams()
  const orderQuery = useQuery({
    queryKey: ["order", id],
    queryFn: () => fetchOrderById(id as string)
  })

  const deliverySteps = [
    {
      title: "Payment Confirmed",
      description: "Your payment is confirmed",
      date: orderQuery?.data?.confirmedAt && formatDate(orderQuery?.data?.confirmedAt as string),
      isCompleted: true,
    },
    {
      title: "Order Processed",
      description: "We are processing your order",
      date: orderQuery?.data?.processedAt && formatDate(orderQuery?.data?.processedAt as string),
      isCompleted: !!orderQuery?.data?.processedAt,
    },
    {
      title: "Out for Delivery",
      description: "Order has been processed and on its way",
      date: orderQuery?.data?.outForDeliveryAt && formatDate(orderQuery?.data?.outForDeliveryAt as string),
      isCompleted: !!orderQuery?.data?.outForDeliveryAt,
    },
    {
      title: "Ready for Pickup",
      description: "Order is ready for pickup",
      date: orderQuery?.data?.completedAt && formatDate(orderQuery?.data?.completedAt as string),
      isCompleted: !!orderQuery?.data?.completedAt,
      isLast: true,
    },
  ];

  return ( !orderQuery?.isPending &&
    <View style={styles.container}>
      <OrderDetails 
        productName={orderQuery?.data?.orderItems?.[0]?.inventory?.name as string}
        trackingId={(id as string)?.split("-")[0]}
        amount={parseInt(orderQuery?.data?.totalAmount as string)}
        deliveryAddress={orderQuery?.data?.address as string}
        // deliveryDate="Nov 5, 2024"
      />
      <DeliveryTracker steps={deliverySteps} />
    </View>
  )
}

export default TrackOrderTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 16,
        gap: 16,
    }
})