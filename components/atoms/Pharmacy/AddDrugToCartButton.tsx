import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Button from '@/components/global/Button'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'
import { ICartPayload } from '@/interfaces/cart'
import toast from '@/libs/toast'
import { addToCart } from '@/services/cart.service'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import AddDrugToCartModal from '@/components/global/Cart/SelectQuantityAndDosageModal'
import { IDose } from '@/interfaces/pharmacy'

const AddDrugToCartButton = ({
  inventoryId,
  doses
}: {
  inventoryId: string
  doses: IDose[]
}) => {
  const queryClient = useQueryClient()
  const [modalOpen, setIsModalOpen] = React.useState<boolean>(false)

  const drugCartMutation = useMutation({
    mutationKey: ["medicine-cart"],
    mutationFn: (payload: ICartPayload) => {
        const res = addToCart(payload)
        return res
    },
    onSuccess: (res: any) => {
        if(res && res?.items) {
            toast.success("Drug added to cart")
            queryClient.invalidateQueries({queryKey: ["medicine-cart"]})
            return
        }

        toast.error("Failed to add drug to cart")
    },
    onError: (err: any) => {
        console.log("err: ", err)
        toast.error(err?.message)
    }
})

const handleAddDrugToCart = (inventoryDoseId: string, quantity: number) => {
    drugCartMutation.mutate({
        inventoryId: inventoryId as string,
        quantity,
        inventoryDoseId
    })
}
  return (
    <>
    <Button
    text='Add to Cart'
    onPress={() => setIsModalOpen(true)}
    disabled={doses?.length == 0}
    />
    <AddDrugToCartModal
    doses={doses}
    visible={modalOpen}
    onClose={() => setIsModalOpen(false)}
    onAddToCart={handleAddDrugToCart}
    />
    </>
  )
}

export default AddDrugToCartButton

const styles = StyleSheet.create({})