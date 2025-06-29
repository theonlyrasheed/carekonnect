import { StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import HamburgerIcon from "@/assets/icons/Hamburger";
import { Colors } from '@/constants/Colors';
import { usePathname } from 'expo-router'
import CartButtonAndModal from '@/components/navigation/CartButtonAndModal'


export const CartAndMenuIcons = () => {
  return (
    <View style={styles.container}>
       <CartButtonAndModal/>
      
      <TouchableOpacity onPress={() => console.log("Menu pressed")}>
        <HamburgerIcon
            width={24}
            height={24}
            color={Colors.OTHERS.KYOTO_HOUSE}
            style={{ marginRight: 10 }}
        />
        </TouchableOpacity>
    </View>
  )
}



const styles = StyleSheet.create({
  container: {
    width: 96,
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  iconButton: {
    height: 48,
    width: 48,
    justifyContent: 'center',
    alignItems: 'center'
  }
})