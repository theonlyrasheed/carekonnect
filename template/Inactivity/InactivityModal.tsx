import React from "react";
import { Modal, Text, TouchableOpacity } from "react-native";

interface InactivityModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const InactivityModal: React.FC<InactivityModalProps> = ({
  isVisible,
  onClose,
}) => {
  return (
    <Modal visible={isVisible} animationType="fade" transparent>
      <TouchableOpacity style={{ flex: 1 }} onPress={onClose} activeOpacity={1}>
        <Text>
          You have been inactive for 3 minutes. Tap anywhere to continue.
        </Text>
      </TouchableOpacity>
    </Modal>
  );
};

export default InactivityModal;
