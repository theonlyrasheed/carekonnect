import CartIcon from '@/assets/icons/Cart';
import { RelativePathString, router } from 'expo-router';
import ApplicationRoutes from '@/config/routes';

import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import Ionicons from "@expo/vector-icons/Ionicons";

interface Props {
  wrapperStyle?: ViewStyle;
  onAddToCart?: () => void;
  isAdded?: boolean;
  disabled?: boolean
}

const AddToCartButton = (props: Props) => {
  return (
    <TouchableOpacity
      onPress={props.onAddToCart}
      disabled={props?.disabled}
      style={[
        styles.button,
        props.isAdded ? styles.addedToCartBtn : styles.addToCartBtn,
        props.wrapperStyle,
        props?.disabled && styles?.disabled
      ]}
    >
      {props.isAdded ? (
        <>
          <Text style={[styles.text, styles.isAddedToCartText]}>
            Added to Cart
          </Text>
        </>
      ) : (
        <>
          <Ionicons
            name="cart-outline"
            size={14}
            color={Colors.OTHERS.DRUID_GREEN}
          />
          <Text style={styles.text}>Add to Cart</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default AddToCartButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 25,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.GREEN.ELEVEN,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    // backgroundColor: Colors.OTHERS.ENOKI,
  },
  addToCartBtn: {
    backgroundColor: Colors.OTHERS.ENOKI,
  },
  addedToCartBtn: {
    backgroundColor: Colors.OTHERS.DRUID_GREEN,
  },
  text: {
    fontSize: 10,
    color: Colors.OTHERS.DRUID_GREEN,
  },
  isAddedToCartText: {
    color: Colors.OTHERS.FALLING_SNOW,
  },
  disabled: {
    opacity: 0.3
  }
});
