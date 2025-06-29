import CustomSafeArea from "@/components/CustomSafeArea";
import ProfileSettings from "@/components/templates/ProfileSettings";
import { Colors } from "@/constants/Colors";
import { View, StyleSheet } from "react-native";

export default function Tab() {
  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <ProfileSettings />
      </View>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: Colors.light.background,
  },
});
