import Button from "@/components/global/Button"
import ApplicationRoutes from "@/config/routes"
import { router } from "expo-router"
import { View, StyleSheet } from "react-native"

const ConfirmLabAppointmentButton = () => {
    return (
      <View style={styles.container}>
        <Button
        text='Proceed to checkout'
        onPress={() => router.push(ApplicationRoutes.LAB_TESTS.LAB_APPOINTMENTS_ORDER_SUMMARY)}
        />

        <Button
        text='Add more to cart'
        variant="secondary"
        />
      </View>
    )
  }
  
  export default ConfirmLabAppointmentButton
  
  const styles = StyleSheet.create({
      container: {
          width: '100%',
          paddingHorizontal: 20,
          gap: 24,
          marginTop: 20
      }
  })