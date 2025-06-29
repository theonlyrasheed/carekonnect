import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Entypo from '@expo/vector-icons/Entypo';

interface OrderDetailsProps {
  productName: string;
  trackingId: string;
  amount: number;
  deliveryAddress: string;
  deliveryDate?: string;
}

const OrderDetails = ({
  productName,
  trackingId,
  amount,
  deliveryAddress,
  deliveryDate
}: OrderDetailsProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Details</Text>

      <View style={styles.section}>
        <View style={styles.iconContainer}>
        <FontAwesome name="cube" size={24} color={Colors.OTHERS.QUESTION_MARK_BLOCK} />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.productName}>{productName}</Text>
          <Text style={styles.trackingId}>Tracking ID: {trackingId}</Text>
          <Text style={styles.amount}>₦{amount.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <View style={styles.iconContainer}>
          <Entypo name="location-pin" size={24} color={Colors.OTHERS.QUESTION_MARK_BLOCK} />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.label}>Delivery Address</Text>
          <Text style={styles.address}>{deliveryAddress}</Text>
          {deliveryDate && <Text style={styles.date}>{deliveryDate}</Text>}
        </View>
      </View>
    </View>
  )
}

export default OrderDetails

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 16,
    gap: 16,
  },
  title: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    fontWeight: '500',
  },
  section: {
    flexDirection: 'row',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.OTHERS.BLOSSOM,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsContainer: {
    flex: 1,
    gap: 4,
  },
  productName: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    fontWeight: '500',
  },
  trackingId: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  amount: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.OTHERS.BILLABONG,
  },
  label: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  address: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  date: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
})
