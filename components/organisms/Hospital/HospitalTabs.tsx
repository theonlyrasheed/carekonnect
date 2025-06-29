import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import TopNavigation from '@/components/navigation/TopNavTabs'
import HospitalCard from '@/components/molecules/Hospital/HospitalCard'
import { RelativePathString } from 'expo-router'
import { useQuery } from '@tanstack/react-query'
import { fetchHospitals } from '@/services/hospital.service'
import FullScreenLoader from '@/components/global/Loader/FullScreenLoader'
import ErrorFallback from '@/components/global/ErrorFallback'
import { IHospital } from '@/interfaces/hospital'
import EmptyFallback from '@/components/global/EmptyFallback'
import ApplicationRoutes from '@/config/routes'

enum TABS {
    RECENT = "Recent",
    MOST_VISITED = "Most visited",
    ALL_HOSPITALS = "All Hospitals",
  }

const HospitalTabs = () => {
    const tabs = [
      "Recent",
      // "Most Visited",
      "All Hospitals"
    ];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const recentHospitalResults = useQuery({
    queryKey: ["hospitals", "recent-hospitals"],
    queryFn: () => fetchHospitals("recent")
  })

  // const mostVisitedHospitalResults = useQuery({
  //   queryKey: ["hospitals", "most-visited-hospitals"],
  //   queryFn: () => fetchHospitals("mostVisited")
  // })

  const allHospitalResults = useQuery({
    queryKey: ["hospitals", "all"],
    queryFn: () => fetchHospitals("all")
  })

  const getActiveTabData = () => {
    switch (activeTab) {
      case TABS.RECENT:
        return recentHospitalResults?.data?.data;
      // case TABS.MOST_VISITED:
      //   return mostVisitedHospitalResults?.data?.data;
      case TABS.ALL_HOSPITALS:
        return allHospitalResults?.data?.data;
      default:
        return allHospitalResults?.data?.data;
    }
  };

  return (
    <View style={styles.container}>
      <TopNavigation
       tabs={tabs}
       activeTab={activeTab}
       setActiveTab={setActiveTab}
      >
        <View style={styles.listContainer}>
          {
            activeTab == "Recent"
            && !recentHospitalResults?.isFetching
            && recentHospitalResults?.data?.data?.length == 0
            && (
              <EmptyFallback
                title="No Recent Hospitals Available"
                message="We couldn't find any hospitals at the moment. Try searching again or check back later."
              />
            )
          }

          {/* {
            activeTab == "Most Visited"
            && !mostVisitedHospitalResults?.isFetching
            && mostVisitedHospitalResults?.data?.data?.length == 0
            && (
              <EmptyFallback
                title="No Most Visited Hospitals Available"
                message="We couldn't find any hospitals at the moment. Try searching again or check back later."
              />
            )
          } */}

          {
            activeTab == "All Hospitals"
            && !allHospitalResults?.isFetching
            && allHospitalResults?.data?.data?.length == 0
            && (
              <EmptyFallback
                title="No Hospitals Available"
                message="We couldn't find any hospitals at the moment. Try searching again or check back later."
              />
            )
          }

          {
            recentHospitalResults?.isFetching
            // || mostVisitedHospitalResults?.isFetching
            || allHospitalResults?.isFetching
            ? <FullScreenLoader heading=''/>
            : getActiveTabData()?.map((hospital: IHospital, i: number) => (
              <HospitalCard
                key={i}
                name={hospital?.name}
                specialties={hospital?.departments?.slice(0, 5)}
                rating={hospital?.rating}
                distance={Number((hospital?.distance / 1000).toFixed(1))}
                isOpen24Hours={false}
                address={hospital?.address}
                imageUri={{uri: hospital?.thumbnailUrl}}
                href={
                  ApplicationRoutes.HOSPITALS.SINGLE_HOSPITAL.replace("[hospitalId]", hospital?.id) as RelativePathString
                }
              />
            ))
          }
        </View>
      </TopNavigation>
    </View>
  )
}

export default HospitalTabs

const styles = StyleSheet.create({
    container: {
        gap: 8
    },
    listContainer: {
      gap: 16,
      marginTop: 16,
      marginBottom: 16,
    }
})