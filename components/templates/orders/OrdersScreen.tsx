import { StyleSheet, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { ThemedView } from "@/components/ThemedView";
import TopNavigation from "@/components/navigation/TopNavTabs";
import Spacer from "@/components/global/Spacer";
import PrescriptionOrderCard from "@/components/organisms/Order/PrescriptionOrderCard";
import SearchInput from "@/components/global/Inputs/SearchInput";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { useQuery } from "@tanstack/react-query";
import { fetchOrders } from "@/services/order.service";
import { Order } from "@/interfaces/order";
import { truncateString } from "@/utils/util";

enum TABS {
  ON_GOING = "On Going",
  COMPLETED = "Completed",
}

const OrdersScreen = () => {
  const tabs = [TABS.ON_GOING, TABS.COMPLETED];
  const [activeTab, setActiveTab] = useState<TABS>(TABS.ON_GOING);
  const [orders, setOrders] = useState<Order[]>([])

  const orderResults = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders
  })

  
  useEffect(() => {
    if (!orderResults?.isPending) setOrders(orderResults?.data?.data as Order[])
  }, [orderResults?.data])
  
  // if (!orderResults?.isPending) console.log("orders: ", orders[0])
  const goToRoute = (id: string, title: string) => {
    router.push({
      pathname: ApplicationRoutes.ORDERS.ORDER_DETAILS,
      params: {
        id,
        title,
        status: activeTab === TABS.ON_GOING ? "ongoing" : "completed",
      },
    });
  };

  const render = () => {
    switch (activeTab) {
      case TABS.ON_GOING:
        return (
          <>
          {
            orders?.map((order, i) => {
              if(order?.status !== "Pending") return
              return(
                <React.Fragment key={i}>
                  <PrescriptionOrderCard
                  date={order?.outForDeliveryAt as string}
                  status={order?.status === "Pending" ? "ongoing" : "completed"}
                  productName={truncateString(order?.orderItems[0]?.inventory?.name, 18)}
                  quantity={order?.orderItems[0]?.quantity}
                  totalPrice={order?.totalAmount}
                  orderNo={order?.id?.split("-")[0]}
                  onPress={() => goToRoute(order?.id, order?.id?.split("-")[0])}
                  />
                  <Spacer space={20} />
                </React.Fragment>
              )
            })
          }
          </>
        )
        
    
      default:
        return (
          <>
          {
            orders?.map((order, i) => {
              if(order?.status == "Pending") return
              return(
                <React.Fragment key={i}>
                  <PrescriptionOrderCard
                  date={order?.outForDeliveryAt as string}
                  status={order?.status === "Pending" ? "ongoing" : "completed"}
                  productName="Melatonin"
                  quantity={order?.orderItems[0]?.quantity}
                  totalPrice={order?.totalAmount}
                  orderNo={order?.id?.split("-")[0]}
                  onPress={() => goToRoute(order?.id, order?.id?.split("-")[0])}
                  />
                  <Spacer space={20} />
                </React.Fragment>
              )
            })
          }
          </>
        )
    }
  }

  return (!orderResults?.isPending &&
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
      <Spacer space={30} />
        <SearchInput
          placeholder="Search for orders"
          wrapperStyle={styles.searchInput}
        />
        <TopNavigation
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        >
          <Spacer space={20} />
        </TopNavigation>
        {!orderResults?.isPending && orderResults?.data && render()}
        <Spacer space={50} />
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  searchInput: {
    marginBottom: 20,
  },
});

export default OrdersScreen;
