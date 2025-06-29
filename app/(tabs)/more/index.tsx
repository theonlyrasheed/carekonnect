import CustomSafeArea from "@/components/CustomSafeArea";
import { Text } from "react-native";
import { View, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function MoreTab() {
  return (
    <CustomSafeArea>
      <View style={styles.container}>
        <Text>Tab [More]</Text>
      </View>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
});
