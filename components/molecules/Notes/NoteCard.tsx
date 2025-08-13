import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'

export type Note = {
  id: string
  title: string
  subtitle: string
  body: string
  dateISO: string
}

const NoteCard: React.FC<{ note: Note }> = ({ note }) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{note.title}</Text>
          <Text style={styles.subtitle}>{note.subtitle}</Text>
        </View>
        <Text style={styles.date}>
          {new Date(note.dateISO).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
          })}
        </Text>
      </View>

      <Text style={styles.body}>{note.body}</Text>
    </View>
  )
}

export default NoteCard

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    ...TextStyles.BODY.MD,
    fontWeight: '700',
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  subtitle: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
    opacity: 0.8,
  },
  date: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  body: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    lineHeight: 20,
  },
})
