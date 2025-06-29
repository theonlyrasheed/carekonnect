import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewProps,
} from "react-native";
import React, { useState, useEffect } from "react";
import CartIcon from "@/assets/icons/Cart";
import ApplicationRoutes from "@/config/routes";
import { usePathname, router, RelativePathString } from "expo-router";
import NavIconContainer from "../molecules/NavIconContainer";
import CartsModal from "../organisms/Cart/CartsModal";
import { getCartCount } from "@/services/cart.service";
import { useQuery } from "@tanstack/react-query";

const CartButtonAndModal = (props: { style?: ViewProps["style"] }) => {
  const pathname = usePathname();
  const [isCartsModalVisible, setIsCartsModalVisible] = useState(false);
  const [testCartCount, setTestCartCount] = useState<number>(0);
  const [drugCartCount, setDrugCartCount] = useState<number>(0);

  const result = useQuery({
    queryKey: ["test-cart", "medicine-cart"],
    queryFn: getCartCount,
  });

  // console.log("count: ", result?.data)

  useEffect(() => {
    if (!result?.isPending) {
      setTestCartCount(Number(result?.data?.testCartItemsCount));
      setDrugCartCount(Number(result?.data?.drugCartItemsCount));
    }
  }, [result?.data]);

  const handleCartPress = () => {
    setIsCartsModalVisible(true);
  };

  const handleCloseCartsModal = () => {
    setIsCartsModalVisible(false);
  };

  const handleNavigate = (screenName: string) => {
    router.push(screenName as RelativePathString);
  };
  return (
    <TouchableOpacity
      onPress={handleCartPress}
      style={[styles.iconButton, props.style]}
    >
      <NavIconContainer
        SvgIcon={<CartIcon />}
        isActive={
          pathname === ApplicationRoutes.CART.MEDICINE ||
          pathname === ApplicationRoutes.CART.TEST
        }
        count={testCartCount + drugCartCount}
        style={{
          minHeight: 0,
          marginTop: 20,
        }}
      />

      <CartsModal
        isVisible={isCartsModalVisible}
        onClose={handleCloseCartsModal}
        onNavigate={handleNavigate}
        testCartCount={testCartCount}
        drugCartCount={drugCartCount}
      />
    </TouchableOpacity>
  );
};

export default CartButtonAndModal;

const styles = StyleSheet.create({
  iconButton: {
    height: 48,
    width: 48,
    justifyContent: "center",
    alignItems: "center",
  },
});
