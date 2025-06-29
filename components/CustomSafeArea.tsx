import { Edges, SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

interface Props {
  children: React.ReactNode;
  removeTopSpacing?: boolean;
}

export default function CustomSafeArea({
  children,
  removeTopSpacing = false,
}: Props) {
  const spacing: Edges = removeTopSpacing
    ? ["bottom", "left", "right"]
    : ["top", "bottom", "left", "right"];
  return (
    <SafeAreaView style={styles.safearea} edges={spacing}>
      {children}
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safearea: {
    flex: 1,
    width: "100%",
    gap: 15,
    backgroundColor: Colors.light.background,
  },
});
