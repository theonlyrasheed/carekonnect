import React from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform, Text } from 'react-native';
import { pageContainer } from '@/constants/globalStyles';
import HeadingAndDescription from '@/components/molecules/auth/HeadingAndDescription';
import DynamicField from '@/components/global/Inputs';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import ApplicationRoutes from '@/config/routes';
import { router, Href } from 'expo-router';
import Entypo from '@expo/vector-icons/Entypo';
import { Colors } from '@/constants/Colors';
import Button from '@/components/global/Button';
import FullScreenLoader from '@/components/global/Loader/FullScreenLoader';
import CustomSafeArea from '@/components/CustomSafeArea';

// Conditionally import MapView only on native platforms
let MapView: any;
let PROVIDER_GOOGLE: any;
if (Platform.OS !== 'web') {
  const maps = require('react-native-maps');
  MapView = maps.MapView;
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
}

export default function Address() {
  const [address, setAddress] = useState('');
  const [isLoading, setisLoading] = useState(false);

  if (isLoading) {
    return (
      <CustomSafeArea>
        <FullScreenLoader heading='Thanks!, Give us a few seconds while we create an account for you...'/>
      </CustomSafeArea>
    );
  }

  const {
    control,
    handleSubmit,
  } = useForm();
  
  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <View style={styles.container}>
      {Platform.OS !== 'web' ? (
        <MapView
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          showsUserLocation
        />
      ) : (
        <View style={[styles.map, styles.webMapPlaceholder]}>
          <Text style={styles.webMapText}>Map View not available on web</Text>
        </View>
      )}

      <View style={{...pageContainer, backgroundColor: "#F8FAF0", paddingTop: 43}}>
        <HeadingAndDescription
          heading='Select Location'
        />

        <Controller
          control={control}
          rules={{required: "Address is required", minLength: {value: 3, message:"Address should be at least 3 characters"}}}
          name="address"
          render={({field: { value, onChange, onBlur }, fieldState: {error}}) => 
            <DynamicField
              name="address"
              type="default"
              placeholder="Enter your address"
              keyboardType="default"
              label="Your location"
              onChangeText={onChange}
              value={value}
              onBlur={onBlur}
              showIcon="address"
              error={error?.message}
            />
          }
        />

        <Button
          text="Save Address"
          extraStyles={{width: '100%'}}
          onPress={() => router.push(ApplicationRoutes.ONBOARDING.SUCCESS)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: 450,
  },
  webMapPlaceholder: {
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webMapText: {
    color: '#666',
    fontSize: 16,
  },
});