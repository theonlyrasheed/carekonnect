import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MedicineSlider from '@/components/organisms/Pharmacy/MedicineSlider'
import MedicineInfo from '@/components/molecules/Pharmacy/MedicineInfo'
import DrugSpecifications from '@/components/molecules/Pharmacy/Specifications'
import AddDrugToCartButton from '@/components/atoms/Pharmacy/AddDrugToCartButton'
import { IDose } from '@/interfaces/pharmacy'
import EmptyFallback from '@/components/global/EmptyFallback'

interface IDrugTemplateProps {
    type: 'drug info' | 'prescription' // used for conditional rendering of doctors prescription or info about the drug
    medicineName: string
    description: string
    status: string
    doses: IDose[]
    reviews: number
    images: string[]
    price?: number
    numInStock?: number
    starRating?: number
    inventoryId: string
}

const DrugInfoTemplate = ({
    type,
    medicineName,
    description,
    status,
    doses,
    reviews,
    images,
    price,
    numInStock,
    starRating,
    inventoryId
}: IDrugTemplateProps) => {
  return (
    <View style={styles.container}>
        {images && images.length > 0 ? (
            <MedicineSlider images={images}/>
        ) : (
            <EmptyFallback
            title='No Images'
            message="We couldn't find any drug images to display"
            />
        )}
        <MedicineInfo
        medicineName={medicineName}
        description={description}
        price={price as number}
        numInStock={numInStock as number}
        starRating={starRating as number}
        numOfReviews={reviews}
        status={status}
        />
        <DrugSpecifications
        type={type}
        // brand="Nature's Bounty"
        // ageRange="Adult"
        doses={doses}
        />

        {
            type == "drug info" &&
            <AddDrugToCartButton
            doses={doses}
            inventoryId={inventoryId}
            />
        }
    </View>
  )
}

export default DrugInfoTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 20,
        gap: 24,
        marginBottom: 100
    }
})