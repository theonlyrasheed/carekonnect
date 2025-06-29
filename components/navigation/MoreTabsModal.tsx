import { moreTabs } from "@/store/navigation/tabs";
import { Href, RelativePathString } from "expo-router";
import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from "react-native";
import Color from "react-native-gifted-chat/src/Color";
import { Colors } from "@/constants/Colors";

interface MoreModalProps {
  isVisible: boolean;
  onClose: () => void;
  onNavigate: (screenName: RelativePathString, option?: any) => void;
  options?: {
    title?: string | React.ReactNode;
    icon?: React.ElementType;
    route: string | Href;
  }[];
  activeIndex?: number;
  position?:
    | "top"
    | "bottom"
    | "center"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";
}

const MoreTabsModal: React.FC<MoreModalProps> = ({
  isVisible,
  onClose,
  onNavigate,
  options = moreTabs,
  position = "bottom-right",
  activeIndex,
}) => {
  const positionStyle = getPosition(position);
  const activeFn = (index: number) =>
    (activeIndex === 0 || activeIndex) && index === activeIndex;
  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={[styles.modalOverlay, positionStyle?.modalOverlay]}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[
            styles.modalContentContainer,
            positionStyle?.modalContentContainer,
          ]}
        >
          <View style={styles.modalContent}>
            {options.map((tab, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.modalButton]}
                onPress={() => {
                  onNavigate(tab.route as RelativePathString, {
                    ...tab,
                    index,
                  });
                  onClose();
                }}
              >
                {tab.icon && <tab.icon />}
                <Text
                  style={[
                    styles.modalButtonText,
                    activeFn(index)
                      ? {
                          color: Colors.OTHERS.KYOTO_HOUSE,
                          borderBottomColor: Colors.OTHERS.KYOTO_HOUSE,
                          fontFamily: "Roboto_700Bold",
                          fontSize: 15,
                          borderBottomWidth: 1,
                          paddingBottom: 4,
                        }
                      : undefined,
                  ]}
                >
                  {tab.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

interface PositionView {
  modalContentContainer?: ViewStyle;
  modalOverlay?: ViewStyle;
}
const getPosition = (position: MoreModalProps["position"]): PositionView => {
  switch (position) {
    case "top-left":
      return {
        modalOverlay: {
          justifyContent: "flex-start",
        },
        modalContentContainer: {
          alignSelf: "flex-start",
          marginTop: "25%",
          marginLeft: "10%",
        },
      };
    case "top-right":
      return {
        modalOverlay: {
          justifyContent: "flex-start",
        },
        modalContentContainer: {
          marginTop: "25%",
          marginLeft: "10%",
        },
      };
    case "bottom-left":
      return {
        modalOverlay: {
          justifyContent: "flex-end",
        },
        modalContentContainer: {
          alignSelf: "flex-start",
        },
      };
    case "bottom":
      return {
        modalOverlay: {
          justifyContent: "flex-end",
        },
        modalContentContainer: {
          alignSelf: "center",
        },
      };
    case "top":
      return {
        modalOverlay: {
          justifyContent: "flex-start",
        },
        modalContentContainer: {
          marginTop: "25%",
          alignSelf: "center",
        },
      };
    case "center":
      return {
        modalOverlay: {
          justifyContent: "center",
        },
        modalContentContainer: {
          marginTop: "25%",
          alignSelf: "center",
        },
      };
  }
  return {};
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContentContainer: {
    width: "50%",
    backgroundColor: "white",
    borderRadius: 12,
    alignSelf: "flex-end",
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginBottom: 100,
    marginRight: 10,
  },
  modalContent: {
    width: "100%",
  },
  modalButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 15,
  },
  modalButtonText: {
    fontSize: 12,
    fontWeight: "500",
  },
});

export default MoreTabsModal;
