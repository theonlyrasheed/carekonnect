import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";
import { TopLeftNavIcons, TopRightNavIcons } from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function AppointmentsLayout() {
    return(
        <Stack screenOptions={{
            headerShown: false,
            headerStyle: styles.headerStyle,
            headerTitleStyle: styles.headerTitleStyle
        }}>
            <Stack.Screen
            name="[appointmentId]"
            options={{
                headerShown: true,
                title: "Appointment ID 0123 2345",
                headerTitleAlign: "left",
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />
            <Stack.Screen
            name="test-details"
            options={{
                headerShown: true,
                title: "Complete Blood Count (CBC)",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="test-result"
            options={{
                headerShown: true,
                title: "Complete Blood Count (CBC)",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="download-success"
            options={{
                headerShown: false,
            }}
            />

            <Stack.Screen
            name="lab-tests-to-take"
            options={{
                headerShown: true,
                title: "Lab Tests",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="labs-offering-test"
            options={{
                title: 'Book Complete Blood Count Test',
                headerShown: true,
                headerTitleAlign:'left',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <CartAndMenuIcons />,
            }}
            />

            <Stack.Screen
            name="single-lab-tests"
            options={{
                title: 'Medtrust Diagnostics',
                headerShown: true,
                headerTitleAlign:'left',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <CartAndMenuIcons />,
            }}
            />

            <Stack.Screen
            name="book-test/[id]"
            options={{
                headerShown: true,
                title: "Book Test",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="book-test-home-collection/[id]"
            options={{
                headerShown: true,
                title: "Book Test - Home Collection Option",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="confirm-test-payment/[reference]"
            options={{
                headerShown: true,
                title: "Confirm Payment",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                // headerRight: () => <TopRightNavIcons />,
            }}
            />


            <Stack.Screen
            name="test-appointment-details"
            options={{
                headerShown: true,
                title: "Appointment Details",
                headerTitleAlign:'center',
                headerStyle: styles.headerStyle,
                headerTitleStyle: styles.headerTitleStyle,
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="payment-method"
            options={{
                title: 'Payment Method',
                headerShown: true,
                headerTitleAlign:'center',
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="checkout-details"
            options={{
                title: 'Checkout Details',
                headerShown: true,
                headerTitleAlign:'center',
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="review-checkout-details"
            options={{
                title: 'Order Summary',
                headerShown: true,
                headerTitleAlign:'center',
                headerLeft: () => <TopLeftNavIcons />,
                headerRight: () => <TopRightNavIcons />,
            }}
            />

            <Stack.Screen
            name="payment-success"
            options={{
                headerShown: false
            }}
            />
        </Stack>
    )
}

const styles = StyleSheet.create({
    headerStyle: {
        backgroundColor: Colors.light.background,
        borderBottomWidth: 0,
      },
    headerTitleStyle: {
      fontSize: 18,
      fontWeight: "bold",
      color: Colors.OTHERS.KYOTO_HOUSE,
    },
})