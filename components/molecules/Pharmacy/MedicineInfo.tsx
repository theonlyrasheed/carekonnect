import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import Entypo from '@expo/vector-icons/Entypo';
import { formatFee } from '@/utils/currency';

const MedicineInfo = ({
    medicineName,
    description,
    price,
    numInStock,
    starRating,
    numOfReviews,
    status
}:{
    medicineName: string
    description: string
    price: number
    numInStock: number
    starRating: number
    numOfReviews: number
    status: string
}) => {
  return (
    <View style={styles.container}>
        <Text style={styles.medicineName}>
            {medicineName}
        </Text>

        <Text style={styles.description}>
            {description}
        </Text>

        {price && <Text style={styles.price}>
            {formatFee(price)}
        </Text>}

        <View style={styles.priceAndStockContainer}>
            <View style={styles.iconAndFigureContainer}>
                {starRating && (
                    <React.Fragment>
                        <Entypo name="star" size={12} color={Colors.GREEN.ELEVEN} />
                        <Text style={styles.stock}>{starRating}</Text>
                    </React.Fragment>
                )}
                <Text style={styles.stock}>{`(${numOfReviews} ${numOfReviews == 1 ? "review" : "reviews"})`}</Text>
            </View>

            <View style={{width: 1, backgroundColor: Colors.light.text, height: 10}}/>

            <Text style={styles.stock}>
            {numInStock && numInStock} {status && status}
            </Text>
        </View>
    </View>
  )
}

export default MedicineInfo

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 9,
        alignItems: 'flex-start'
    },
    medicineName: {
        ...TextStyles.BODY.LG,
        fontWeight: '700'
    },
    description: {
        ...TextStyles.BODY.MD,
    },
    priceAndStockContainer: {
        flexDirection: 'row',
        gap: 4,
        alignItems: 'center',
        justifyContent: 'flex-start'
    },
    price: {
        ...TextStyles.BODY.LG,
        color: Colors.GREEN.EIGHT,
        fontWeight: '700'
    },
    stock: {
        ...TextStyles.BODY.SM,
    },
    iconAndFigureContainer: {
        gap: 2,
        height: 14,
        flexDirection: 'row',
        justifyContent: 'flex-start'
      },
})