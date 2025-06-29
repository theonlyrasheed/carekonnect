import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native'
import React from 'react'
import { Entypo, MaterialIcons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import { Float } from 'react-native/Libraries/Types/CodegenTypes'

const StarRatingAndDistance = ({
    starRating,
    distance,
    containerStyles
}: {
    distance: Float | number
    starRating: Float | number
    containerStyles?: StyleProp<ViewStyle>
}) => {
  return (
    <View style={[styles.ratingAndDistanceContainer, containerStyles]}>
        <View style={styles.iconAndFigureContainer}>
            <Entypo name="star" size={12} color={Colors.GREEN.ELEVEN} />
            <Text style={styles.distanceAndRatingText}>{starRating}</Text>
        </View>

        <View style={styles.iconAndFigureContainer}>
            <MaterialIcons
            name="location-pin"
            size={12}
            color={Colors.GREEN.ELEVEN}
            />
            <Text style={styles.distanceAndRatingText}>{distance}KM</Text>
        </View>
    </View>
  )
}

export default StarRatingAndDistance

const styles = StyleSheet.create({
    ratingsAndAmountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%'
    },
    ratingAndDistanceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12
    },
    iconAndFigureContainer: {
        gap: 2,
        height: 14,
        flexDirection: 'row',
        justifyContent: 'flex-start'
    },
    distanceAndRatingText: {
        ...TextStyles.BODY.SM,
        fontSize: 10
    },
    price: {
        ...TextStyles.BODY.XL,
        color: Colors.GREEN.ELEVEN,
        fontWeight: '700'
    }
})