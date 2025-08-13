import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

export type Note = {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  dateISO: string;
};

const NoteCard: React.FC<{ note: Note }> = ({ note }) => {
  const goToDetails = () => {
    router.push({
      pathname: APP_ROUTES.NOTES.NOTE_DETAILS,
      params: {
        id: note.id,
        title: note.title,
        subtitle: note.subtitle,
        body: note.body,
        dateISO: note.dateISO,
        diagnosis: note.subtitle,
      },
    });
  };

  return (
    <Pressable style={styles.card} onPress={goToDetails}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{note.title}</Text>
          <Text style={styles.subtitle}>{note.subtitle}</Text>
        </View>
        <Text style={styles.date}>
          {new Date(note.dateISO).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "2-digit",
          })}
        </Text>
      </View>

      <Text style={styles.body}>{note.body}</Text>
    </Pressable>
  );
};

export default NoteCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    borderRadius: 8,
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    ...TextStyles.BODY.MD,
    fontWeight: "700",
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
    textAlign: "right",
  },
});
