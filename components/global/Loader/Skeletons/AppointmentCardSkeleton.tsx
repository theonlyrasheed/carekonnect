import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/Colors';

const { width } = Dimensions.get('window');

export const SingleAppointmentCardSkeleton = () => {
  return (
    <View style={styles.card}>
      <View style={styles.tag} />
      <View style={styles.name} />

      <View style={styles.infoContainer}>
        <View style={{ flex: 1, gap: 8 }}>
          <View style={styles.infoLine1} />
          <View style={styles.infoLine2} />
        </View>
        <View style={styles.viewPill} />
      </View>
    </View>
  );
};

const GroupAppointmentCardSkeleton = ({ num = 3 }: { num?: number }) => {
  return (
    <View style={styles.group}>
      {Array.from({ length: num }).map((_, i) => (
        <View key={i} style={{ width: width - 100 }}>
          <SingleAppointmentCardSkeleton />
        </View>
      ))}
    </View>
  );
};

export default GroupAppointmentCardSkeleton;

const styles = StyleSheet.create({
  group: {
    gap: 16,
  },
  card: {
    width: '100%',
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  tag: {
    width: '30%',
    height: 10,
    borderRadius: 6,
    backgroundColor: Colors.OTHERS.SKELETON,
  },
  name: {
    width: '50%',
    height: 16,
    borderRadius: 6,
    backgroundColor: Colors.OTHERS.SKELETON,
    marginBottom: 4,
  },
  infoContainer: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoLine1: {
    width: '70%',
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.OTHERS.SKELETON,
  },
  infoLine2: {
    width: '50%',
    height: 10,
    borderRadius: 6,
    backgroundColor: Colors.OTHERS.SKELETON,
  },
  viewPill: {
    width: 64,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.OTHERS.SKELETON,
  },
});
