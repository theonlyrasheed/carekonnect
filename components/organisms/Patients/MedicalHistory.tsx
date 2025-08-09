import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import ScreenSection from '@/components/global/ScreenSection'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import StatusBadge from '@/components/global/StatusBadge'
import Button from '@/components/global/Button'
import { DateTime } from 'luxon'
import { APP_ROUTES } from '@/config/routes'
import { RelativePathString, router } from 'expo-router'

export type MedicalHistoryItem = {
  id: string
  date: string // ISO string
  doctorName: string
  diagnosis: string
  treatment: string
  status: 'upcoming' | 'completed'
}

interface Props {
  items?: MedicalHistoryItem[]
  onView?: (id: string) => void
}

const mockItems: MedicalHistoryItem[] = [
  {
    id: 'apt-1',
    date: DateTime.now().plus({ days: 2 }).toISO() as string,
    doctorName: 'Dr. Aremu Tosin',
    diagnosis: 'Headache',
    treatment: 'Lifestyle changes',
    status: 'upcoming',
  },
  {
    id: 'apt-2',
    date: DateTime.now().minus({ days: 7 }).toISO() as string,
    doctorName: 'Dr. Aremu Tosin',
    diagnosis: 'Headache',
    treatment: 'Lifestyle changes',
    status: 'completed',
  },
]

const PatientMedicalHistory = ({ items = mockItems, onView }: Props) => {
  const renderItem = ({ item }: { item: MedicalHistoryItem }) => {
    const dt = DateTime.fromISO(item.date)
    const dateLabel = dt.isValid
      ? dt.toLocaleString({ day: '2-digit', month: 'short', year: 'numeric' })
      : item.date

    const badgeColor =
      item.status === 'upcoming'
        ? Colors.OTHERS.COLD_BLOODED
        : Colors.OTHERS.DELICATE_SAPLING

    const cardTint = item.status === 'upcoming' ? Colors.OTHERS.GREAT_JOY : Colors.OTHERS.ENOKI

    const handleView = () => {
      if (onView) return onView(item.id)
      router.push({
        pathname: APP_ROUTES.APPOINTMENTS.APPOINTMENT_DETAILS as RelativePathString,
        params: { id: item.id },
      })
    }

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.dateText}>{dateLabel}</Text>
          <StatusBadge backgroundColor={badgeColor} text={item.status} />
        </View>

        <Text style={styles.doctorName}>{item.doctorName}</Text>

        <View style={[styles.summaryBox, { backgroundColor: Colors.OTHERS.GREAT_JOY }]}>
          <View style={styles.summaryContent}>
            <View style={styles.detailsCol}>
              <View style={styles.row}>
                <Text style={styles.summaryLabel}>Diagnosis:</Text>
                <Text style={styles.summaryValue}>{item.diagnosis}</Text>
              </View>
              <View style={[styles.row, { marginTop: 6 }]}>
                <Text style={styles.summaryLabel}>Treatment:</Text>
                <Text style={styles.summaryValue}>{item.treatment}</Text>
              </View>
            </View>

            <View style={styles.actionCol}>
              <Button text="View" extraStyles={styles.viewButton} onPress={handleView} />
            </View>
          </View>
        </View>
      </View>
    )
  }

  if (!items?.length) return null

  return (
    <ScreenSection
      sectionTitle="Medical Appointment History"
      link={{ text: 'View All', href: '/(tabs)/home/patients/medical-history' as any }}
    >
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        scrollEnabled={false}
      />
    </ScreenSection>
  )
}

export default PatientMedicalHistory

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  dateText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  doctorName: {
    ...TextStyles.BODY.LG,
    fontWeight: '700',
    marginBottom: 8,
  },
  summaryBox: {
    padding: 12,
    borderRadius: 8,
  },
  summaryContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailsCol: {
    flex: 1,
  },
  actionCol: {
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  row: {
    flexDirection: 'row',
  alignItems: 'center',
  },
  summaryLabel: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.NATURE_SURROUNDS,
  },
  summaryValue: {
    ...TextStyles.BODY.MD,
    fontWeight: '600',
  marginLeft: 6,
  flexShrink: 1,
  },
  viewButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    height: 36,
  },
})