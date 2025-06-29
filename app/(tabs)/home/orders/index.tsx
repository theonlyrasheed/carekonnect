import CustomSafeArea from "@/components/CustomSafeArea";
import OrdersScreen from "@/components/templates/orders/OrdersScreen";
import { StyleSheet } from "react-native";

export default function OrdersIndexScreen() {
  return (
    <CustomSafeArea removeTopSpacing>
      <OrdersScreen />
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
});
