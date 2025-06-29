import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import HamburgerIcon from "@/assets/icons/Hamburger";
import { Colors } from '@/constants/Colors';
import NavIconContainer from '@/components/molecules/NavIconContainer';
import CartIcon from '@/assets/icons/Cart';
import { usePathname } from 'expo-router'
import ApplicationRoutes from '@/config/routes'


export const CartAndMenuIcons = () => {
  const pathname = usePathname()
  return (
    <View style={styles.container}>
       <TouchableOpacity style={styles.iconButton}>
        <NavIconContainer
        SvgIcon={ <CartIcon/>}
        isActive={pathname === ApplicationRoutes.CART.INDEX}
        count={2}
        style={{
            minHeight: 0,
            marginBottom: 0,
            marginTop: 0
        }}
        />
      </TouchableOpacity>
      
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