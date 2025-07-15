import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";

export default function CustomModal({
  isVisible,
  children,
  onClose,
  title,
  extraStyles,
  displayContainerStyle,
}: {
  isVisible: boolean;
  children: React.ReactElement;
  onClose: () => void;
  title?: string;
  extraStyles?: any;
  displayContainerStyle?: any;
}) {
  return (
    <Modal animationType="fade" transparent={true} visible={isVisible}>
      <View style={styles.overlay}/>
      <View style={[styles.modalContent, extraStyles]}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>{title}</Text>
          </View>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <MaterialIcons name="close" size={20} color={Colors.BROWN.SIX} />
          </Pressable>
        </View>

        <View style={[styles.displayContainer, displayContainerStyle]}>{children}</View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    alignItems: "center",
    width: "100%",
    gap: 10,
    height: "75%",
    backgroundColor: Colors.light.background,
    borderTopRightRadius: 32,
    borderTopLeftRadius: 32,
    position: "absolute",
    bottom: 0,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
    position: "relative"
  },
  titleContainer: {
    flex: 1,
    alignItems: "flex-start",
  },
  titleText: {
    fontWeight: "700",
    ...TextStyles.HEADING.SM,
    marginLeft: 20,
  },
  closeButton: {
    position: "absolute",
    right: 20,
    top: 0,
    borderWidth: 2,
    borderColor: Colors.BROWN.SIX,
    borderRadius: 50,
    height: 25,
    width: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  displayContainer: {
    flexDirection: "row",
    gap: 20,
  },
});
