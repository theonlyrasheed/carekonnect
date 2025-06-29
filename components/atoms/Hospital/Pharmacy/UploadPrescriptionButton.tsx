import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/Colors';
import Feather from '@expo/vector-icons/Feather';
import TextStyles from '@/constants/TextStyles';
import { router } from 'expo-router';
import ApplicationRoutes from '@/config/routes';

const UploadPrescriptionButton = () => {

  return (
    <TouchableOpacity onPress={() => router.push(ApplicationRoutes.HOSPITALS.PHARMACY.UPLOAD_PRESCRIPTION)}>
        <View style={styles.container}>
            <Feather name="upload" size={24} color={Colors.OTHERS.BASILISK_LIZARD} />
            <Text style={styles.text}>Upload Prescription</Text>
        </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 88,
    gap: 16,
    backgroundColor: Colors.GREEN.ELEVEN,
    borderRadius: 8
  },
  text: {
    ...TextStyles.BODY.MD,
    color: '#FFFFFF'
  }
});

export default UploadPrescriptionButton;