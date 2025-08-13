import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import Button from "@/components/global/Button";
import { useLocalSearchParams } from "expo-router";
import Spacer from "@/components/global/Spacer";

export default function NoteDetailsScreen() {
  const params = useLocalSearchParams<{
    id: string;
    title?: string;
    subtitle?: string;
    body?: string;
    dateISO?: string;
    symptoms?: string;
    diagnosis?: string;
  }>();

  const dateLabel = params.dateISO
    ? new Date(params.dateISO as string).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "2-digit",
      })
    : "";

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Spacer space={27} />
        <View style={styles.content}>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{dateLabel}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Symptoms</Text>
            <Text style={styles.value}>
              {(params.symptoms as string) || ""}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Diagnosis</Text>
            <Text style={styles.value}>
              {(params.diagnosis as string) ||
                (params.subtitle as string) ||
                ""}
            </Text>
          </View>

          <View style={[styles.row, { alignItems: "flex-start" }]}>
            <Text style={styles.label}>Notes</Text>
            <View style={styles.notesBox}>
              <Text style={styles.notesText}>
                {(params.body as string) || ""}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button text="Download Note" onPress={() => {}} />
        </View>
      </ScrollView>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.OTHERS.mainBackground,
    flex: 1,
    padding: 16,
  },
  content: {
    borderColor: Colors.OTHERS.FALLING_SNOW,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  label: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  value: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    fontWeight: "700",
  },
  notesBox: {
    flex: 1,
    backgroundColor: Colors.OTHERS.ENOKI,
    borderRadius: 12,
    padding: 14,
    textAlign: "right",
  },
  notesText: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.KYOTO_HOUSE,
    textAlign: "center",
    lineHeight: 20,
  },
  footer: {
    marginTop: 48,
  },
});
