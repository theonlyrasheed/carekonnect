import { StyleSheet, Text, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import TestInfoAndPriceCard from '@/components/atoms/LabTests/TestInfoAndPriceCard'
import { Colors } from '@/constants/Colors'
import Subtotal from '@/components/molecules/Cart/Subtotal'
import { BottomButtonsForTestCart } from '@/components/molecules/Cart/BottomButtons'
import { getCart } from '@/services/cart.service'
import { useQuery } from '@tanstack/react-query'
import EmptyFallback from '@/components/global/EmptyFallback'
import type { ICartItem } from '@/interfaces/cart'

const TestCartTemplate = () => {
    const [cartItems, setCartItems] = useState<ICartItem[]>([])

    const cartResult = useQuery({
        queryKey: ["test-cart"],
        queryFn: () => {
            return getCart("test")
        }
    })

    useEffect(() => {
        if(!cartResult?.isPending) setCartItems(cartResult?.data?.items)
    }, [cartResult?.data])

    // console.log("cart test: ", cartResult?.data?.items?.[0])
  return (
    <View style={styles.container}>
        <View style={styles.itemsContainer}>
            {
                !cartResult?.isFetching && !cartResult?.isError && cartResult?.data?.items?.length == 0 && (
                    <EmptyFallback title='No items in your test cart'/>
                )
            }

            {
                cartItems?.map((item: ICartItem, i: number) => {
                    return(
                        <TestInfoAndPriceCard
                        key={i}
                        title={item?.laboratoryTest?.name}
                        description={item?.laboratoryTest?.description}
                        price={Number(item?.laboratoryTest?.price)}
                        cancelButton
                        textColor={Colors.light.text}
                        containerStyles={{
                            backgroundColor: "#ffffff",
                            padding: 15,
                            borderRadius: 12
                        }}
                        itemId={item?.id}
                        setCartItems={setCartItems}
                        />
                    )
                })
            }
            {cartResult?.data && <Subtotal subtotal={cartResult?.data?.totalAmount}/>}
        </View>

        {
            cartResult?.data && cartResult?.data?.items?.length > 0 && (
                <BottomButtonsForTestCart
                payload={{
                    "provider": "paystack",
                    "cartId": cartResult?.data?.id,
                    "appointmentAt": "2090-11-17T14:35:22.000Z",
                    "mode": "lab"
                }}
                subTotal={cartResult?.data?.totalAmount}
                />
            )
        }
    </View>
  )
}

export default TestCartTemplate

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
    }
})