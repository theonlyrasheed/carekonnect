import { StyleSheet, Text, View, Image, TouchableOpacity, ImageSourcePropType } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import { Entypo, MaterialIcons } from '@expo/vector-icons'
import { RelativePathString, router } from 'expo-router'
import type { IHospitalDepartment } from '@/interfaces/hospital'

interface HospitalCardProps {
  name: string;
  specialties: {id: string, name: string}[] | IHospitalDepartment[];
  rating: number;
  distance: number;
  isOpen24Hours?: boolean;
  address: string;
  imageUri?: ImageSourcePropType;
  href?: RelativePathString;
}

const HospitalCard = ({
  name,
  specialties,
  rating,
  distance,
  isOpen24Hours = false,
  address,
  imageUri,
  href
}: HospitalCardProps) => {
  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={() => href && router.push(href)}
    >
      <Image 
        source={imageUri}
        style={styles.image}
      />
      
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>

        <View style={styles.specialtiesContainer}>
          {specialties?.map((specialty, index: number) => (
            <View key={index} style={styles.specialtyTag}>
              <Text style={styles.specialtyText}>
                {
                  (specialty as { id: string, name: string})?.name
                  ??
                  (specialty as IHospitalDepartment)?.department?.name
                }
                </Text>
            </View>
          ))}
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Entypo name="star" size={16} color={Colors.GREEN.ELEVEN} />
            <Text style={styles.infoText}>{rating}</Text>
          </View>

          <View style={styles.infoItem}>
            <MaterialIcons name="location-pin" size={16} color={Colors.GREEN.ELEVEN} />
            <Text style={styles.infoText}>{distance} km</Text>
          </View>

          {isOpen24Hours && (
            <View style={styles.infoItem}>
              <MaterialIcons name="access-time" size={16} color={Colors.GREEN.ELEVEN} />
              <Text style={styles.infoText}>Opens 24/7</Text>
            </View>
          )}
        </View>

        <Text style={styles.address}>{address}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default HospitalCard

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 8,
    padding: 6,
    gap: 12,
    width: '100%',
  },
  image: {
    width: 74,
    height: 74,
    borderRadius: 40,
  },
  content: {
    flex: 1,
    gap: 8,
  },
  name: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    fontWeight: '700',
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  specialtyTag: {
    backgroundColor: Colors.OTHERS.CREME_DE_MENTHE,
    padding: 8,
    borderRadius: 20,
  },
  specialtyText: {
    ...TextStyles.BODY.SM,
    color: Colors.GREEN.ELEVEN,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  address: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
})