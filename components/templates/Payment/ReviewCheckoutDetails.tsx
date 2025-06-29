import { StyleSheet, View } from 'react-native'
import React from 'react'
import MedicineCartCard from '@/components/organisms/Cart/MedicineCartCard'
import CheckoutDeliveryDetails from '@/components/organisms/payment/CheckoutDeliveryDetails'
import ReviewDeliveryDetailsBottomButton from '@/components/atoms/Payment/ReviewDeliveryDetailsBottomButtons'
import { router, useLocalSearchParams } from 'expo-router'
import { ICartItem } from '@/interfaces/cart'
import { getCart } from '@/services/cart.service'
import { useQuery } from '@tanstack/react-query'
import ApplicationRoutes from '@/config/routes'

const ReviewCheckoutDetailsTemplate = () => {
    const params = useLocalSearchParams()

    const [cartItems, setCartItems] = React.useState<ICartItem[]>([])
    const cartResult = useQuery({
        queryKey: ["medicine-cart"],
        queryFn: () => {
            return getCart("drug")
        }
    })

    // console.log("cart: ", cartResult?.data)

    React.useEffect(() => {
        if(cartResult?.data?.items && cartResult?.data?.items?.length > 0) {
            setCartItems(cartResult?.data?.items)
        } else {
            router.dismissTo(ApplicationRoutes.CART.MEDICINE)
        }
    }, [cartResult?.data])
  return (
    <View style={styles.container}>
      <View style={styles.itemsContainer}>
      {
           cartItems?.length > 0 && cartItems?.map((item: ICartItem, i:number) => {
                return(
                    <MedicineCartCard
                    key={i}
                    {...item}
                    drugName={item?.inventory?.name}
                    price={Number(item?.price)}
                    imageSource={{uri: item?.inventory?.thumbnail}}
                    quantity={item?.quantity}
                    dosage={`${item?.dose?.strength} ${item?.dose?.unit}`}
                    inventoryDoseId={item?.inventoryDoseId}
                    appointmentAt={"2090-11-17T14:35:22.000Z"}
                    itemId={item?.id}
                    setCartItems={setCartItems}
                    />
                )
            })
        }
      </View>

      <CheckoutDeliveryDetails
      name={params?.name as string}
      phoneNumber={params?.phoneNumber as string}
      address={params?.address as string}
      logisticsCompany={params?.logistics_company as string}
      subTotal={cartResult?.data?.totalAmount}
      deliveryFee={cartResult?.data?.deliveryFee ?? 0}
      />

      <ReviewDeliveryDetailsBottomButton
      totalAmount={Number(cartResult?.data?.totalAmount) + Number(cartResult?.data?.deliveryFee ?? 0)}
      cartId={cartResult?.data?.id}
      params={params as {
        name: string
        address: string
        phoneNumber: string
      }}
      subTotal={cartResult?.data?.totalAmount}
      deliveryFee={cartResult?.data?.deliveryFee ?? 0}
      />
    </View>
  )
}

export default ReviewCheckoutDetailsTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 20,
        paddingHorizontal: 20,
        paddingBottom: 100
    },
    itemsContainer: {
        gap: 15,
        width: "100%",
    }
})