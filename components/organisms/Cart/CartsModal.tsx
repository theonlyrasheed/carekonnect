import { RelativePathString, usePathname } from "expo-router";
import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { getCartCount } from "@/services/cart.service";
import { useQuery } from "@tanstack/react-query";
import ApplicationRoutes from "@/config/routes";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { ICartNavItem } from "@/interfaces/cart";

interface CartModalProps {
  isVisible: boolean;
  onClose: () => void;
  onNavigate: (screenName: RelativePathString) => void;
  testCartCount: number
  drugCartCount: number
}

const CartsModal: React.FC<CartModalProps> = ({
  isVisible,
  onClose,
  onNavigate,
  testCartCount,
  drugCartCount
}) => {
  const pathname = usePathname();

  const carts: ICartNavItem[] = [
    {
      title: "Medicine Cart",
      route: ApplicationRoutes.CART.MEDICINE,
      icon: <AntDesign name="medicinebox" size={24} color={Colors.BROWN.SIX} />,
      count: drugCartCount,
    },
    {
      title: "Test Cart",
      route: ApplicationRoutes.CART.TEST,
      icon: <Entypo name="lab-flask" size={24} color={Colors.BROWN.SIX} />,
      count: testCartCount,
    },
  ];

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.modalContentContainer}>
          <View style={styles.modalContent}>
            {carts.map((cart, index) => {
              const isActive = pathname === cart.route;
              
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.modalButton,
                    isActive && styles.activeModalButton
                  ]}
                  onPress={() => {
                    onNavigate(cart.route as RelativePathString);
                    onClose();
                  }}
                >
                  {cart.icon}
                  <Text style={[
                    styles.modalButtonText,
                    isActive && styles.activeModalButtonText
                  ]}>
                    {cart.title}
                  </Text>
                  {cart.count > 0 && (
                    <View style={styles.countContainer}>
                      <Text style={styles.countText}>{cart.count}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContentContainer: {
    width: "50%",
    backgroundColor: "white",
    borderRadius: 12,
    alignSelf: "flex-end",
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginTop: 50,
    marginRight: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalContent: {
    width: "100%",
  },
  modalButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 15,
    borderRadius: 8,
  },
  activeModalButton: {
    backgroundColor: Colors.GREEN.TWO,
  },
  modalButtonText: {
    fontSize: 12,
    fontWeight: "500",
    flex: 1, // This ensures the text doesn't push the count off screen
  },
  activeModalButtonText: {
    color: Colors.GREEN.ELEVEN,
    fontWeight: "600",
  },
  countContainer: {
    backgroundColor: Colors.RED.SEVEN,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countText: {
    color: Colors.OTHERS.WHITE,
    fontSize: 10,
    fontWeight: "600",
  },
});

export default CartsModal;
