import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import DetailsLayout from '@/components/global/DetailsLayout'
import TextStyles from '@/constants/TextStyles'
import { IDose } from '@/interfaces/pharmacy'
import { FlatList } from 'react-native-gesture-handler'
import { formatFee } from '@/utils/currency'

const details = [
    {
        label: "Dosage",
        value: "1 capsule, twice daily (morning and evening)"
    },
    {
        label: "Instructions",
        value: "Take with a glass of water after meals to avoid stomach upset."
    },
    {
        label: "Start Date",
        value: "1st November 2024"
    },
    {
        label: "End Date",
        value: "7th November 2024"
    },
    {
        label: "Refill Details",
        value: "Monthly refill not required"
    },
    {
        label: "Additional Notes",
        value: "Avoid alcohol; may cause drowsiness"
    }
]

type DrugSpecificationProps = {
    type: 'prescription' | 'drug info'
    brand?: string
    ageRange?: string
    dosage?: string
    doses: IDose[]
}

const DrugSpecifications = ({
    type,
    brand,
    ageRange,
    dosage,
    doses
}: DrugSpecificationProps) => {

    const renderPrescriptionOrDetails = () => {
        switch (type) {
            case "prescription":
                return <PrescriptionDetails/>
        
            default:
                return (
                <ExtraDrugDetails
                brand={brand}
                ageRange={ageRange}
                dosage={dosage ?? "As prescribed by your Doctor"}
                doses={doses}
                />
            )
        }
    }

    if(!brand && !ageRange && (!doses || doses.length == 0)) {
        return null
    }
  return (
    <ScreenSection
    sectionTitle='Specifications'
    titleStyles={{...TextStyles.BODY.LG, fontWeight: '700'}}
    containerStyles={{gap: 8}}
    >
        {renderPrescriptionOrDetails()}
    </ScreenSection>
  )
}

export default DrugSpecifications

const PrescriptionDetails = () => (
    <DetailsLayout
    items={details}
    extraStyles={{backgroundColor: "transparent"}}
    />
)

const ExtraDrugDetails = ({
    brand,
    ageRange,
    doses
}: Omit<DrugSpecificationProps, "type">) => {
    return (
        <View style={styles.extraInfoContainer}>
            {brand && <View style={styles.extraInfoItemContainer}>
                <Text style={styles.itemTitle}>Brand</Text>
                <Text style={styles.itemDescription}>{brand}</Text>
            </View>}
    
            {ageRange && <View style={styles.extraInfoItemContainer}>
                <Text style={styles.itemTitle}>Age Range</Text>
                <Text style={styles.itemDescription}>{ageRange}</Text>
            </View>}
    
            {
                doses && doses?.length > 0 && 
                <View style={styles.extraInfoItemContainer}>
                    <Text style={styles.itemTitle}>Dosage</Text>
                    {/* <Text style={styles.itemDescription}>{dosage}</Text> */}
                    <View style={styles.dosageContainer}>
                        {
                            doses?.map((dose, i) => {{
                                return(
                                    <Text key={i}>
                                        {`${dose?.strength} ${dose?.unit}, ${dose?.form}. ${formatFee(dose?.price)}`}
                                    </Text>
                                )
                            }})
                        }
                    </View>
                </View>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    extraInfoContainer: {
        width: '100%',
        gap: 16,
        alignItems: 'flex-start',
        justifyContent: 'flex-start'
    },
    extraInfoItemContainer: {
        gap: 2,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: '100%',
    },
    itemTitle: {
        ...TextStyles.BODY.MD,
        fontWeight: '700',
    },
    itemDescription: {
        ...TextStyles.BODY.SM,
    },
    dosageContainer: {
        alignItems: 'flex-start',
        gap: 10
    }
})