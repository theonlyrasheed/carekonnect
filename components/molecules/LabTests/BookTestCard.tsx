import { StyleSheet, Text, View, ImageSourcePropType, Image } from 'react-native'
import React from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import { Float } from 'react-native/Libraries/Types/CodegenTypes';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BookTestButton from '@/components/atoms/LabTests/BookTestButton';
import { RelativePathString } from 'expo-router';
import { Link } from 'expo-router';

interface AddToCartCardProps {
    title: string
    description: string
    distance: Float | number
    starRating: Float | number
    price: Float | number
    href: RelativePathString
}

const BookTestCard = ({
    title,
    description,
    distance,
    starRating,
    price,
    href
}: AddToCartCardProps) => {
  return (
    <View style={styles.container}>
        <View style={styles.infoContainer}>
            <View style={styles.textContainer}>
                <Link style={styles.title} href={href}>
                    {title}
                </Link>
                <Text style={styles.description}>
                    {description}
                </Text>
            </View>

            <View style={styles.ratingsAndAmountContainer}>
                <View style={styles.ratingAndDistanceContainer}>
                    <View style={styles.iconAndFigureContainer}>
                        <Entypo name="star" size={12} color={Colors.GREEN.ELEVEN} />
                        <Text style={styles.distanceAndRatingText}>{starRating}</Text>
                    </View>

                    <View style={styles.iconAndFigureContainer}>
                        <MaterialIcons name="location-pin" size={12} color={Colors.GREEN.ELEVEN} />
                        <Text style={styles.distanceAndRatingText}>{distance}KM from you</Text>
                    </View>
                </View>

                <Text style={styles.price}>
                    N{price}
                </Text>
            </View>

            <BookTestButton href={href}/>
        </View>
    </View>
  )
}

export default BookTestCard

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: "#ffffff",
        minHeight: 139,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 5,
        paddingVertical: 14,
        paddingHorizontal: 11,
    },
    imageContainer: {
        backgroundColor: "#F2F4F7",
        width: '25%',
        height: 107,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 57,
        height: 79
    },
    infoContainer: {
        gap: 12,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        minWidth: '73%',
        flex: 1
    },
    textContainer: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        width: '100%'
    },
    title: {
        ...TextStyles.BODY.LG,
        fontWeight: '700',
        lineHeight: 26
    },
    description: {
        fontSize: 10,
        fontWeight: '500',
        lineHeight: 18
    },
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