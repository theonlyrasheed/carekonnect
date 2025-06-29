import { StyleSheet, Text, View, Image, TouchableOpacity, Pressable } from 'react-native'
import React, { Dispatch, SetStateAction, useEffect } from 'react'
import { ImageSourcePropType } from 'react-native'
import { Float } from 'react-native/Libraries/Types/CodegenTypes'
import StarRatingAndDistance from '@/components/global/StarRatingAndDistance'
import ItemQuantityControllerButtons from '@/components/molecules/Cart/ItemQuantityControllerButtons'
import { useState } from 'react'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import { truncateString } from '@/utils/util'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ICartItem, IUpdateCartItemPayload } from '@/interfaces/cart'
import { updateCartItem, deleteCartItem } from '@/services/cart.service'
import toast from '@/libs/toast'
import { formatFee } from '@/utils/currency'

type MedicineCartCardProps = {
    imageSource: ImageSourcePropType
    drugName: string
    dosage: string
    price: number
    starRating?: Float | number
    distance?: Float | number
    quantity?: number
    itemId: string
    inventoryDoseId: string
    appointmentAt: string
    setCartItems: Dispatch<SetStateAction<ICartItem[]>>
}

const MedicineCartCard = ({
    imageSource,
    drugName,
    dosage,
    price,
    starRating = 0,
    distance = 0,
    quantity,
    itemId,
    inventoryDoseId,
    appointmentAt,
    setCartItems
}: MedicineCartCardProps) => {
    const [currentQty, setcurrentQty] = useState<number>(quantity ?? 0)
    const qc = useQueryClient()

    const mutation = useMutation({
        mutationKey: ['medicine-cart'],
        mutationFn: (payload: IUpdateCartItemPayload) => {
            return updateCartItem(payload, itemId)
        },
        onSuccess: (res: any) => {
            // console.log("update res: ", res)
            if(res?.items) {
                qc.invalidateQueries({queryKey: ['medicine-cart']})
            }
        },
        onError: (err) => {
            console.log("error updating cart item: ", err)
            toast.error("Failed to update cart item")
        }
    })

    const deleteMutation = useMutation({
        mutationKey: ['medicine-cart'],
        mutationFn: () => {
            return deleteCartItem(itemId)
        },
        onSuccess: (res: any) => {
            // console.log("delete res: ", res)
            if(res?.$attributes) {
                setCartItems(prev => prev.filter(item => item?.id !== itemId))
                qc.invalidateQueries({queryKey: ['medicine-cart']})
            }
        },
        onError: (err) => {
            console.log("error deleting cart item: ", err)
            toast.error("Failed to remove cart item")
        }
    })

    const increaseQty = () => {
        setcurrentQty(prev => prev + 1)
    }

    const decreaseQty = () => {
        setcurrentQty(prev => {
            if(prev == 0) return 0
            return prev - 1
        })
    }

    useEffect(() => {
        if(currentQty !== quantity) {
            mutation.mutate({quantity: currentQty})
        }
    }, [currentQty])

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <View style={styles.imageBackground}>
            <Image
            source={imageSource}
            style={styles.image}
            />
        </View>
      </View>

      <View style={styles.middleSection}>
        <Text style={styles.drugNameText}>
            {truncateString(drugName, 19)}
        </Text>

        <Text style={styles.dosageText}>
            {dosage}
        </Text>

        <Text style={styles.priceText}>
            {formatFee(price)}
        </Text>

        {/* <StarRatingAndDistance
        starRating={starRating as number | Float}
        distance={distance as number | Float}
        /> */}
      </View>

      <View style={styles.quantityControllerContainer}>
        <ItemQuantityControllerButtons
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onDelete={() => deleteMutation.mutate()}
        quantity={currentQty}
        />
      </View>
    </View>
  )
}

export default MedicineCartCard

const styles = StyleSheet.create({
    container: {
        width: '100%',
        minHeight: 98,
        maxHeight: 100,
        paddingHorizontal: 12,
        paddingVertical: 15,
        gap: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: "#ffffff",
        borderRadius: 12,
    },
    imageContainer: {
        height: '100%',
    },
    imageBackground: {
        height: 74,
        width: 74,
        borderRadius:'50%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.OTHERS.GREAT_JOY
    },
    image: {
        height: "70%",
        width: "60%",
    },
    middleSection: {
        height: '100%',
        gap: 2,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        flexGrow: 1
    },
    drugNameText: {
        ...TextStyles.BODY.MD,
        fontWeight: '600'
    },
    dosageText: {
        ...TextStyles.BODY.SM,
    },
    priceText: {
        ...TextStyles.BODY.SM,
        fontWeight: '500',
        color: Colors.GREEN.ELEVEN
    },
    quantityControllerContainer: {
        height: '100%',
        justifyContent: 'center',
        alignItems: "center",
        position: 'relative',
        
    },
})