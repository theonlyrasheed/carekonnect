import { StyleSheet, Text, View, Pressable, StyleProp, ViewStyle } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import TextStyles from '@/constants/TextStyles'
import AntDesign from '@expo/vector-icons/AntDesign';
import { Colors } from '@/constants/Colors';
import BookTestButton from './BookTestButton';
import { formatFee } from '@/utils/currency';
import toast from '@/libs/toast';
import { deleteCartItem } from '@/services/cart.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ICartItem } from '@/interfaces/cart';

type TestInfoAndPriceCardProps = {
    title: string
    description?: string
    price?: number | null
    cancelButton?: boolean
    textColor?: string
    containerStyles?: StyleProp<ViewStyle>;
    showBookTestBtn?: boolean
    onBookTest?: () => void
    priceColor?: string
    itemId: string
    setCartItems: Dispatch<SetStateAction<ICartItem[]>>
}

const TestInfoAndPriceCard = ({
    title,
    description,
    price,
    cancelButton,
    textColor = "#FFFFFF",
    containerStyles,
    showBookTestBtn,
    onBookTest,
    priceColor,
    itemId,
    setCartItems
}: TestInfoAndPriceCardProps) => {
    const qc = useQueryClient()

    const deleteMutation = useMutation({
        mutationKey: ['test-cart'],
        mutationFn: () => {
            return deleteCartItem(itemId)
        },
        onSuccess: (res: any) => {
            // console.log("delete res: ", res)
            if(res?.$attributes) {
                setCartItems(prev => prev.filter(item => item?.id !== itemId))
                qc.invalidateQueries({queryKey: ['test-cart']})
            }
        },
        onError: (err) => {
            console.log("error deleting cart item: ", err)
            toast.error("Failed to remove cart item")
        }
    })
  return (
    <View style={[styles.container, containerStyles]}>
        <View style={styles.textContainer}>
            <Text style={[styles.title, {color: textColor}]}>
                {title}
            </Text>
            {
                description &&
                <Text style={[styles.description, {color: textColor}]}>
                    {description}
                </Text>
            }
        </View>
        <View  style={styles.priceContainer}>
            {
                cancelButton &&
                <Pressable onPress={() => deleteMutation.mutate()}>
                    <AntDesign name="closecircleo" size={16} color={Colors.OTHERS.DEPTHS_OF_NIGHT} />
                </Pressable>
            }

            <Text style={[styles.price, {color: priceColor ?? textColor}]}>
                {price && formatFee(price)}
            </Text>

            {
                showBookTestBtn && (
                    <BookTestButton onPress={onBookTest} extraStyles={{width: 92, height: 28}}/>
                )
            }
        </View>
    </View>
  )
}

export default TestInfoAndPriceCard

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    textContainer: {
        gap: 8,
        alignItems: 'flex-start',
        width: "70%"
    },
    priceContainer: {
        gap: 8,
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    title: {
        ...TextStyles.BODY.MD,
        fontWeight: '700'
    },
    description: {
        ...TextStyles.BODY.SM,
        lineHeight: 20,
        width: '100%'
    },
    price: {
        ...TextStyles.BODY.XL,
        fontWeight: '700',
        color: Colors.GREEN.ELEVEN
    }
})