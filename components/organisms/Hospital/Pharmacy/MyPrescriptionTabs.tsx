import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import TopNavigation from '@/components/navigation/TopNavTabs'
import {
  pendingDrugs,
  deliveredDrugs,
  cancelledDrugs
} from '@/store/hospital/pharmacy/my-prescriptions'
import AddToCartCard from '@/components/global/Cart/AddToCartCard'
import { RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

enum TABS {
    PENDING = "Pending",
    DELIVERED = "Delivered",
    CANCELLED = "Cancelled"
}

const MyPrescriptionTabs = () => {
    const tabs = ["Pending", "Delivered", "Cancelled"];
    const [activeTab, setActiveTab] = useState(tabs[0]);
  
    const getActiveTabData = () => {
      switch (activeTab) {
          case TABS.PENDING:
              
              return (
                  <View style={styles.cardsContainer}>
                    {
                      pendingDrugs?.map((drug, i) => {
                        return(
                          <AddToCartCard
                          key={i}
                          {...drug}
                          href={drug.href as RelativePathString}
                          type={drug.type as "pending" | "drug" | "test" | "info"}
                          buttonStyle={{width: 100, borderRadius: 4, height: 32}}
                          onAdd={() => router.push(ApplicationRoutes.CART.MEDICINE)}
                          onCancel={() => {}}
                          />
                        )
                      })
                    }
                  </View>
              )
  
          case TABS.DELIVERED:
              return (
                <View style={styles.cardsContainer}>
                    {
                      deliveredDrugs?.map((drug, i) => {
                        return(
                          <AddToCartCard
                          key={i}
                          {...drug}
                          href={drug.href as RelativePathString}
                          type={drug.type as "pending" | "drug" | "test" | "info"}
                          />
                        )
                      })
                    }
                  </View>
              );
  
          case TABS.CANCELLED:
              return(
                <View style={styles.cardsContainer}>
                    {
                      cancelledDrugs?.map((drug, i) => {
                        return(
                          <AddToCartCard
                          key={i}
                          {...drug}
                          href={drug.href as RelativePathString}
                          type={drug.type as "pending" | "drug" | "test" | "info"}
                          />
                        )
                      })
                    }
                  </View>
              )
      
          default:
              return (
                <View></View>
              )
      }
    }
  return (
    <TopNavigation
    tabs={tabs}
    activeTab={activeTab}
    setActiveTab={setActiveTab}
    >
        {getActiveTabData()}
    </TopNavigation>
  )
}

export default MyPrescriptionTabs

const styles = StyleSheet.create({
  cardsContainer: {
    width: '100%',
    gap: 20
  }
})