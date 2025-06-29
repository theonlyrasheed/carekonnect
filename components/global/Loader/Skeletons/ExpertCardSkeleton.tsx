import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'

const GroupExpertCardSkeleton = ({
  num = 5
}: {
  num?: number
}) => {
  return (
    <View style={styles.groupContainer}>
      {
        Array.from({ length: num })?.map((_, i) => (
          <SingleExpertCardSkeleton key={i} />
        ))
      }
    </View>
  )
}

export const SingleExpertCardSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* Profile Image Skeleton */}
      <View style={styles.imageContainer} />

      <View style={styles.infoContainer}>
        {/* Name Skeleton */}
        <View style={styles.nameContainer}>
          <View style={styles.nameSkeleton} />
          <View style={styles.specialtySkeleton} />
        </View>

        {/* Rating and Distance Skeleton */}
        <View style={styles.ratingDistanceContainer}>
          <View style={styles.ratingContainer} />
          <View style={styles.distanceContainer} />
        </View>
      </View>
    </View>
  )
}

export default GroupExpertCardSkeleton

const styles = StyleSheet.create({
  groupContainer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 5,
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  container: {
    minWidth: 130,
    height: 165,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 6,
    gap: 10,
    alignItems: "center",
  },
  imageContainer: {
    width: 74,
    height: 74,
    borderRadius: 50,
    backgroundColor: Colors.OTHERS.SKELETON,
  },
  infoContainer: {
    gap: 8,
    width: '100%',
  },
  nameContainer: {
    gap: 4,
    alignItems: "center",
  },
  nameSkeleton: {
    width: '80%',
    height: 14,
    backgroundColor: Colors.OTHERS.SKELETON,
    borderRadius: 4,
  },
  specialtySkeleton: {
    width: '60%',
    height: 10,
    backgroundColor: Colors.OTHERS.SKELETON,
    borderRadius: 4,
  },
  ratingDistanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  ratingContainer: {
    width: 40,
    height: 14,
    backgroundColor: Colors.OTHERS.SKELETON,
    borderRadius: 4,
  },
  distanceContainer: {
    width: 40,
    height: 14,
    backgroundColor: Colors.OTHERS.SKELETON,
    borderRadius: 4,
  },
})