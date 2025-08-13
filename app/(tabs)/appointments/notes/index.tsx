import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import Spacer from "@/components/global/Spacer";
import NoteCard, { Note } from "@/components/molecules/Notes/NoteCard";

const NotesScreen = () => {
  const notes: Note[] = [
    {
      id: "1",
      title: "Chronic Headache",
      subtitle: "Malaria",
      body: "Patient presented with symptoms of mild fever and persistent cough. Based on the examination, it appears to be a viral infection. Advised rest, increased fluid intake, and prescribed Paracetamol for fever management.",
      dateISO: "2024-11-03T00:00:00.000Z",
    },
    {
      id: "2",
      title: "Chronic Headache",
      subtitle: "Malaria",
      body: "Patient presented with symptoms of mild fever and persistent cough. Based on the examination, it appears to be a viral infection. Advised rest, increased fluid intake, and prescribed Paracetamol for fever management.",
      dateISO: "2024-11-03T00:00:00.000Z",
    },
    {
      id: "3",
      title: "Chronic Headache",
      subtitle: "Malaria",
      body: "Patient presented with symptoms of mild fever and persistent cough. Based on the examination, it appears to be a viral infection. Advised rest, increased fluid intake, and prescribed Paracetamol for fever management.",
      dateISO: "2024-11-03T00:00:00.000Z",
    },
  ];

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <Spacer space={12} />
        <Button
          text="Add New Notes"
          variant="secondary"
          textStyles={styles.addText}
          extraStyles={styles.addButton}
          onPress={() => {}}
        />
        <Spacer space={12} />

        <FlatList
          data={notes}
          keyExtractor={(n) => n.id}
          renderItem={({ item }) => <NoteCard note={item} />}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </CustomSafeArea>
  );
};

export default NotesScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.OTHERS.mainBackground,
    flex: 1,
  },
  addButton: {
    backgroundColor: Colors.OTHERS.WHITE,
    borderColor: Colors.OTHERS.SILENT_STORM,
  },
  addText: {
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
});
