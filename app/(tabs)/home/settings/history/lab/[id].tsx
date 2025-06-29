import { ScrollView, View } from "react-native";
import React from "react";
import TestDetailsTemplate from "@/components/templates/labTests/Details";
import { StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";

const LabReceiptScreen = () => {
  return (
    <CustomSafeArea>
    <ScrollView>
      <View style={styles.container}>
          <TestDetailsTemplate/>
      </View>
    </ScrollView>
  </CustomSafeArea>
  );
};

export default LabReceiptScreen;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12,
  },
});
