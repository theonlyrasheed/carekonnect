import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import Spacer from "@/components/global/Spacer";
import NoteCard, { Note } from "@/components/molecules/Notes/NoteCard";
import { useQuery } from "@tanstack/react-query";
import { fetchPatientNotes } from "@/services/notes.service";
import { useLocalSearchParams, router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";

const NotesScreen = () => {
  const { patientId, appointmentId } = useLocalSearchParams<{
    patientId?: string;
    appointmentId?: string;
  }>();

  const result = useQuery({
    queryKey: ["patient-notes", patientId, appointmentId],
    queryFn: () =>
      fetchPatientNotes(
        patientId as string,
        appointmentId as string | undefined
      ),
    enabled: !!patientId,
  });

  //   console.log('result', result?.data)

  const notes: Note[] = React.useMemo(() => {
    const list = (result?.data ?? []) as any[];
    return list.map((n: any) => ({
      id: String(n.id),
      title: n.noteType
        ? String(n.noteType).charAt(0).toUpperCase() +
          String(n.noteType).slice(1)
        : "Note",
      subtitle:
        n.appointmentId || n.appointment?.id
          ? "Appointment"
          : n.labTestId || n.labTest?.id
            ? "Lab Test"
            : "Patient",
      body: n.content || "",
      dateISO: n.createdAt,
    }));
  }, [result?.data]);

  console.log("notes", notes);

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        {/* <Spacer space={12} />
        <Button
          text="Add New Notes"
          variant="secondary"
          onPress={() =>
            router.replace({
              pathname: APP_ROUTES.NOTES.CREATE,
              params: { patientId, appointmentId },
            })
          }
        /> */}
        <Spacer space={32} />

        {result.isLoading ? (
          <FullScreenLoader
            hideLoadingText
            size="small"
            heading=""
            loadingText=""
          />
        ) : !Boolean(notes.length) ? (
          <EmptyFallback
            title="No notes yet"
            message="There are no notes for this patient."
          />
        ) : (
          <FlatList
            data={notes}
            keyExtractor={(n) => n.id}
            renderItem={({ item }) => <NoteCard note={item} />}
            ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
            contentContainerStyle={{ paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
          />
        )}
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
});
