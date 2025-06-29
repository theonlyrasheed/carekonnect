import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import DrugInfoTemplate from '@/components/templates/pharmacy/DrugInfo'
import { useLocalSearchParams } from 'expo-router'
import { useQuery } from '@tanstack/react-query'
import { fetchPharmacyDrugById } from '@/services/pharmacies.service'
import { IDose } from '@/interfaces/pharmacy'

const SinglePharmacyDrugInfoScreen = () => {
  const { inventoryId } = useLocalSearchParams()

  const drug = useQuery({
    queryKey: ['pharmacy-drug', inventoryId],
    queryFn: () => fetchPharmacyDrugById(inventoryId as string)
  })

  // console.log("drug: ", drug?.data)

  return (
    <CustomSafeArea>
        <ScrollView>
          {
            !drug?.isPending && drug?.data &&
            <DrugInfoTemplate
            type="drug info"
            medicineName={drug?.data?.name as string}
            description={drug?.data?.description as string}
            status={drug?.data?.status as string}
            doses={drug?.data?.doses as IDose[]}
            reviews={drug?.data?.totalReviews as number}
            images={drug?.data?.images as string[]}
            price={Number(drug?.data?.price) as number ?? null}
            numInStock={drug?.data?.numInStock as number ?? null}
            starRating={drug?.data?.rating as number ?? null}
            inventoryId={inventoryId as string}
            />
          }
        </ScrollView>
    </CustomSafeArea>
  )
}

export default SinglePharmacyDrugInfoScreen

const styles = StyleSheet.create({})