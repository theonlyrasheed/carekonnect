import { StyleSheet, View } from 'react-native'
import React from 'react'
import Subtotal from '@/components/molecules/Cart/Subtotal'
import { BottomButtonsForMedicineCart } from '@/components/molecules/Cart/BottomButtons'
import MedicineCartCard from '@/components/organisms/Cart/MedicineCartCard'
import { getCart } from '@/services/cart.service'
import { useQuery } from '@tanstack/react-query'
import type { ICartItem } from '@/interfaces/cart'
import EmptyFallback from '@/components/global/EmptyFallback'

const MedicineCartTemplate = () => {
    const [cartItems, setCartItems] = React.useState<ICartItem[]>([])

    const cartResult = useQuery({
        queryKey: ["medicine-cart"],
        queryFn: () => {
            return getCart("drug")
        }
    })

    React.useEffect(() => {
        if(!cartResult?.isPending) {
            setCartItems(cartResult?.data?.items)
        }
    }, [cartResult?.data])

    // console.log("cart: ",cartResult?.data)
  return (
    <View style={styles.container}>
        <View style={styles.itemsContainer}>
        {
            !cartResult?.isPending && cartItems?.length == 0 && (
                <EmptyFallback title='No items in your medicine cart'/>
            )
        }
        {
           cartItems?.map((item: ICartItem, i:number) => {
                return(
                    <MedicineCartCard
                    key={i}
                    {...item}
                    drugName={item?.inventory?.name}
                    price={Number(item?.price)}
                    imageSource={{uri: item?.inventory?.thumbnail}}
                    quantity={item?.quantity}
                    dosage={`${item?.dose?.form} (${item?.dose?.strength} ${item?.dose?.unit})`}
                    inventoryDoseId={item?.inventoryDoseId}
                    appointmentAt={"2090-11-17T14:35:22.000Z"}
                    itemId={item?.id}
                    setCartItems={setCartItems}
                    />
                )
            })
        }

        {cartResult?.data && <Subtotal subtotal={cartResult?.data?.totalAmount}/>}
        </View>

        {cartItems?.length > 0 && <BottomButtonsForMedicineCart/>}
    </View>
  )
}

export default MedicineCartTemplate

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