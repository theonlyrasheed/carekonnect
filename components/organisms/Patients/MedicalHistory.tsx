import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import StatusBadge from '@/components/global/StatusBadge'
import Button from '@/components/global/Button'
import { DateTime } from 'luxon'
import { APP_ROUTES } from '@/config/routes'
import { RelativePathString, router } from 'expo-router'
import { useQuery } from '@tanstack/react-query'
import { fetchPatientMedicalHistory } from '@/services/patients.service'
import FullScreenLoader from '@/components/global/Loader/FullScreenLoader'
import ErrorFallback from '@/components/global/ErrorFallback'
import EmptyFallback from '@/components/global/EmptyFallback'
import { IPatient } from '@/interfaces/patient'

export type MedicalHistoryItem = {
  id: string
  date: string
  doctorName: string
  diagnosis: string
  treatment: string
  status: 'upcoming' | 'completed'
}

interface Props {
  patient?: IPatient
  patientUserId?: string
  query?: string
  onView?: (id: string) => void
}

const PatientMedicalHistory = ({ patient, patientUserId, query, onView }: Props) => {
  const patientId = patient?.id || patientUserId || ""
  console.log({patientId})

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['patient-medical-history', patientId],
    queryFn: () => fetchPatientMedicalHistory(patientId),
    enabled: !!patientId,
  })

  console.log('data', data)

  const items: MedicalHistoryItem[] = !data
    ? []
    : [
        ...(data.surgicalHistory || []).map((surg, idx) => {
          const dateIso = DateTime.fromObject({
            year: surg.year,
            month: 1,
            day: 1,
          }).toISO() as string
          return {
            id: `surg-${surg.type}-${surg.year}-${idx}`,
            date: dateIso,
            doctorName: 'Surgery',
            diagnosis: surg.type,
            treatment: surg.notes || 'Surgical procedure',
            status: 'completed' as const,
          }
        }),
        ...(data.currentMedications || []).map((m, idx) => ({
          id: `med-${m.name}-${idx}`,
          date: DateTime.now().toISO() as string,
          doctorName: 'Medication',
          diagnosis: m.name,
          treatment: [m.dosage, m.frequency].filter(Boolean).join(' • ') || '—',
          status: 'upcoming' as const,
        })),
      ]

  const q = (query || '').trim().toLowerCase()
  const filtered = q
    ? items.filter((item) =>
        item.doctorName.toLowerCase().includes(q) ||
        item.diagnosis.toLowerCase().includes(q) ||
        item.treatment.toLowerCase().includes(q)
      )
    : items

  const renderItem = ({ item }: { item: MedicalHistoryItem }) => {
    const dt = DateTime.fromISO(item.date)
    const dateLabel = dt.isValid
      ? dt.toLocaleString({ day: '2-digit', month: 'short', year: 'numeric' })
      : item.date

    const badgeColor =
      item.status === 'upcoming'
        ? Colors.OTHERS.COLD_BLOODED
        : Colors.OTHERS.DELICATE_SAPLING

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

  return (
    <>
      {!patientId && (
        <EmptyFallback
          title="No patient selected"
          message="This section needs a patient to load medical history."
        />
      )}

      {patientId && isPending && (
        <FullScreenLoader hideLoadingText size="small" heading="" loadingText="" />
      )}

      {patientId && isError && (
        <ErrorFallback
          message={error instanceof Error ? error.message : 'Failed to load medical history.'}
        />
      )}

      {patientId && !isPending && !isError && (
        filtered.length ? (
          <FlatList
            data={filtered}
            keyExtractor={(i) => i.id}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            scrollEnabled={false}
          />
        ) : (
          <EmptyFallback title="No records found" message="No medical history to show." />
        )
      )}
    </>
  )
}

export default PatientMedicalHistory

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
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