import { StyleSheet, Text, View, ScrollView, Image, Pressable, Platform } from 'react-native'
import React, { useState } from 'react'
import HeadingAndDescription from '@/components/molecules/auth/HeadingAndDescription'
import Button from '@/components/global/Button'
import { Href, router } from 'expo-router'
import { pageContainer } from '@/constants/globalStyles'
import CustomSafeArea from '@/components/CustomSafeArea'
import ThumbsUpHeartIcon from '@/assets/icons/ThumbsUpHeart'
import TextStyles from '@/constants/TextStyles'
import { Colors } from '@/constants/Colors'
import * as Location from 'expo-location';
import ApplicationRoutes from '@/config/routes'

const LocationPermission = () => {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const getLocationPermission = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied.');
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setLocation(location);
  }

  return (
    <CustomSafeArea>
        <ScrollView>
            <View style={{...pageContainer}}>
                <HeadingAndDescription
                heading='Second, we need access to Location and we’re done.'
                description='Your location helps our system to map down possible infection chains on a larger scale.'
                />

                <Image
                source={require("@/assets/icons/location.png")}
                width={222}
                height={222}
                style={styles.image}
                />
            </View>

            <Pressable
            style={styles.skipButton}
            onPress={() => router.push(ApplicationRoutes.AUTH.SIGNIN as Href<string | object>)}
            >
                <Text style={{...TextStyles.BODY.MD, fontWeight: '700'}}>
                    Skip
                </Text>
            </Pressable>

            <View style={styles.footer}>
                <ThumbsUpHeartIcon/>

                <Text style={{...TextStyles.BODY.LG, lineHeight: 26}}>
                It is very important that you choose the “Always Allow” option in the next dialog. It makes the system work better. Thank you.
                </Text>

                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                    <Button
                    text="Enter address"
                    backgroundColor='transparent'
                    borderColor="#74796D"
                    textColor="#446832"
                    extraStyles={{borderWidth: 1}}
                    onPress={() => router.push(ApplicationRoutes.ONBOARDING.ADDRESS as Href<string | object>)}
                    />
                    <Button
                    text="Grant access"
                    hoverColor={Colors.GREEN.SIX}
                    onPress={getLocationPermission}
                    />
                </View>
            </View>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default LocationPermission

const styles = StyleSheet.create({
    image: {height: 222, width: 222},
    skipButton: {
        height: 36,
        width: 43,
        position: 'absolute',
        bottom: 300,
        right: 23,
        backgroundColor: "#DFE4D7",
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 24
    },
    footer: {
        height: 287,
        backgroundColor: "#DFE4D7",
        paddingHorizontal: 20,
        paddingVertical: 23,
        paddingTop: 40,
        gap:32,
        marginTop: 35
    }
})