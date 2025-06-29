import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HospitalCard from '@/components/molecules/Hospital/HospitalCard'
import FileUpload from '@/components/global/Inputs/FileUpload'
import OurProducts from '@/components/organisms/Hospital/Pharmacy/OurProducts'
import UploadPrescriptionButton from '@/components/atoms/Hospital/Pharmacy/UploadPrescriptionButton'

const HospitalPharmacyScreenTemplate = () => {
  return (
    <View style={styles.container}>
        <View style={styles.hospitalCardAndPrescriptionUploadContainer}>
            <HospitalCard
            name="Salem Hospital"
            address="123 Hospital Drive, Salem, OR 97301"
            specialties={["Orthopedics", "Neurology", "Cardiology"]}
            rating={4.5}
            distance={1.2}
            isOpen24Hours
            imageUri={require("@/assets/images/hospital.jpeg")}
            />

            <UploadPrescriptionButton/>
        </View>

        <OurProducts/>
    </View>
  )
}

export default HospitalPharmacyScreenTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 20,
        gap: 30,
        paddingBottom: 100
    },
    hospitalCardAndPrescriptionUploadContainer: {
        gap: 16,
        width: '100%'
    }
})