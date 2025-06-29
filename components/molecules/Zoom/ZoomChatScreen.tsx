import { Card, Text, Icon } from "@rneui/themed";
import React, { useState, useRef, useEffect } from "react";
import {
  FlatList,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Keyboard,
  TextInput,
  Modal,
  TouchableWithoutFeedback,
  EmitterSubscription,
} from "react-native";
import Input from "@/components/global/Inputs/TextInput";
import {
  EventType,
  useZoom,
  ZoomVideoSdkChatMessage,
} from "@zoom/react-native-videosdk";
import { DateTime } from "luxon";
import { Colors } from "@/constants/Colors";

const messages = [
  { id: "1", user: "Alice", text: "Hi there!", time: "10:01 AM" },
  { id: "2", user: "you", text: "Hey Alice!", time: "10:02 AM" },
  { id: "3", user: "Bob", text: "Good morning!", time: "10:03 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
  { id: "4", user: "you", text: "Morning Bob!", time: "10:04 AM" },
];

interface ZoomChatModalProps {
  showChat: boolean;
  setShowChat: (show: boolean) => void;
}

export default function ZoomChatModal({
  showChat,
  setShowChat,
  listeners,
}: ZoomChatModalProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    (ZoomVideoSdkChatMessage & Record<string, any>)[]
  >([]);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const flatListRef = useRef<FlatList>(null);
  const zoom = useZoom();

  useEffect(() => {
    const fetchMessage = async (messageItem: ZoomVideoSdkChatMessage) => {
      try {
        const user = await zoom.session.getMySelf();

        const isYou = user.userId === messageItem.senderUser.userId;
        const name = messageItem.senderUser.userName;
        const msg = {
          ...messageItem,
          user: isYou ? "You" : name,
          text: messageItem.content,
          isYou,
          id: messageItem.messageID,
        };

        setMessages((prev) => {
          if (prev.some((m) => m.messageID === msg.messageID)) {
            return prev;
          }
          return [...prev, msg].filter((msg) => msg);
        });
      } catch (e) {
        console.log(e, "mko");
      }
    };
    const chat = zoom.addListener(
      EventType.onChatNewMessageNotify,
      fetchMessage,
    );
    listeners.current.push(chat);
  }, []);
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleSend = async () => {
    if (message.trim()) {
      await zoom.chatHelper.sendChatToAll(message.trim());
      // Here you would typically send the message to your backend
      console.log("Sending message:", message);
      setMessage("");
      Keyboard.dismiss();
    }
  };

  const renderItem = ({ item }) => {
    const isYou = item.isYou;
    const time = DateTime.fromMillis(item.timestamp * 1000).toRelative();
    // .toLocaleString(
    //   DateTime.TIME_SIMPLE,
    // );
    return (
      <View
        style={[
          styles.messageContainer,
          isYou ? styles.rightAlign : styles.leftAlign,
        ]}
      >
        <View style={[styles.card, styles.cardLeft, isYou && styles.cardRight]}>
          <Text style={styles.username}>{isYou ? "You" : item.user}</Text>
          <Text style={styles.messageText}>{item.text}</Text>
          <Text style={styles.timeText}>{time}</Text>
        </View>
      </View>
    );
  };

  const closeModal = () => {
    Keyboard.dismiss();
    setShowChat(false);
  };

  return (
    <Modal
      visible={showChat}
      animationType="slide"
      transparent={true}
      onRequestClose={closeModal}
    >
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.modalOverlay} />
      </TouchableWithoutFeedback>

      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Chat</Text>
          <TouchableOpacity onPress={closeModal}>
            <Icon name="close" type="material" size={24} />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={111}
        >
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item, index) => item.id + index}
            renderItem={renderItem}
            contentContainerStyle={{
              // paddingBottom: keyboardVisible ? 50 : 20,
              paddingTop: 10,
            }}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
            onLayout={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
          />

          <View
            style={[
              styles.inputContainer,
              {
                paddingBottom: keyboardVisible ? 120 : 20,
              },
            ]}
          >
            <Input
              ref={inputRef}
              showIcon="chatbubble-ellipses"
              placeholder={"What's on your mind?"}
              name={"chat-message"}
              value={message}
              onChangeText={setMessage}
              onSubmitEditing={handleSend}
              returnKeyType="send"
              blurOnSubmit={false}
              style={styles.input}
            />
            <TouchableOpacity
              style={styles.sendButton}
              onPress={handleSend}
              disabled={!message.trim()}
            >
              <Icon
                name="send"
                type="material"
                color={
                  message.trim() ? Colors.OTHERS.primary : Colors.OTHERS.WISDOM
                }
                size={24}
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "75%",
    backgroundColor: Colors.OTHERS.WHITE,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 15,
    paddingBottom: 0,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.OTHERS.BILLABONG,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  container: {
    flex: 1,
  },
  messageContainer: {
    flexDirection: "row",
    marginVertical: 4,
  },
  leftAlign: {
    justifyContent: "flex-start",
    paddingLeft: 10,
  },
  rightAlign: {
    justifyContent: "flex-end",
    paddingRight: 10,
  },
  card: {
    borderRadius: 12,
    padding: 10,
    maxWidth: "80%",
    margin: 0,
  },
  cardLeft: {
    backgroundColor: Colors.OTHERS.MORNING_HAZE,
    borderRadius: 12,
  },
  cardRight: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
  },
  username: {
    fontWeight: "bold",
    marginBottom: 4,
    color: Colors.OTHERS.DARK_CHARCOAL,
  },
  messageText: {
    fontSize: 16,
  },
  timeText: {
    fontSize: 12,
    color: Colors.OTHERS.PENDING_TEXT,
    marginTop: 4,
    textAlign: "right",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingBottom: 10,
    backgroundColor: Colors.OTHERS.WHITE,
    position: "relative",
  },
  input: {
    // flex: 1,
    // marginRight: 10,
    // width: "80%",
  },
  sendButton: {
    // width: "30%",
    padding: 10,
    position: "relative",
    right: 50,
  },
});
