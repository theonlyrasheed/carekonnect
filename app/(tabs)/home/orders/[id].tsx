import { View, Text, ScrollView, StyleSheet } from "react-native";
import React from "react";
import ScreenSection from "@/components/global/ScreenSection";
import { Colors } from "@/constants/Colors";
import DeliveryCustomerDetails from "@/components/molecules/Payment/DeliveryCustomerDetails";
import DeliveryCostDetails from "@/components/molecules/Payment/DeliveryCostDetails";
import CustomSafeArea from "@/components/CustomSafeArea";
import OrderedMedication from "@/components/organisms/Order/OrderedMedication";
import Spacer from "@/components/global/Spacer";
import { useLocalSearchParams } from "expo-router";
import { useNavigation } from "expo-router";
import Button from "@/components/global/Button";
import ApplicationRoutes from "@/config/routes";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchOrderById } from "@/services/order.service";
import { getDistance } from "@/utils/location";
import { useUser } from "@/hooks/useUser";
import { formatFee } from "@/utils/currency";

const OrderStatusScreen = () => {
  const navigation = useNavigation();
  const { status, title, id } = useLocalSearchParams();
  const { user } = useUser()

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: title,
    });
  }, [title]);

  const orderQuery = useQuery({
    queryKey: ["order", id],
    queryFn: () => fetchOrderById(id as string)
  })

  // console.log("orderQuery: ", orderQuery?.data)

  const handleButtonClick = () => {
    if (status === "ongoing") {
      router.push({
        pathname: ApplicationRoutes.PAYEMENTS.TRACK_ORDER,
        params: {id}
      });
    }
    // else {
    //   navigation.navigate("/");
    // }
  };

  const distance = () => {
    return getDistance(
      user?.location?.lat as number,
      user?.location?.long as number,
      Number(orderQuery?.data?.latitude),
      Number(orderQuery?.data?.longitude)
    )
  }

  const customerDetails = [
    {label: "Name", value: orderQuery?.data?.name as string},
    {label: "Address", value: orderQuery?.data?.address as string},
    {label: "Phone number", value: orderQuery?.data?.phoneNumber as string}
  ]

  const costDetails = [
    {label: "Subtotal", value: formatFee(Number(orderQuery?.data?.totalAmount))},
    {label: "Delivery Fee", value: formatFee(Number(orderQuery?.data?.deliveryFee))},
    {label: "Total", value:formatFee( Number(orderQuery?.data?.totalAmount! + orderQuery?.data?.deliveryFee))}
  ]

  return (
    <CustomSafeArea>
      <ScrollView style={styles.container}>
        {
          orderQuery?.data?.orderItems?.map((item, i) => {
            return(
              <OrderedMedication
              // dosage="3 daily"
              key={i}
              drugName={item?.inventory?.name}
              price={Number(item?.price)}
              distance={Number(distance())}
              starRating={Number(orderQuery?.data?.pharmacy?.rating)}
              imageSource={{uri: item?.inventory?.thumbnail}}
            />
            )
          })
        }
        <Spacer space={24} />

        <ScreenSection sectionTitle="Delivery Details">
          <DeliveryCustomerDetails items={customerDetails} />
          <DeliveryCostDetails items={costDetails}/>
          <Spacer space={36} />
          <Button
            text={status === "ongoing" ? "Track Order" : "Re-order"}
            onPress={handleButtonClick}
          />
        </ScreenSection>
        <Spacer space={100} />
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
  },
});

export default OrderStatusScreen;
