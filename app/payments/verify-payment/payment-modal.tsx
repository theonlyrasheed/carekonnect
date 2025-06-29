import React from "react";
import { useLocalSearchParams } from "expo-router";

import WebView from "react-native-webview";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
} from "react-native";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/build/MaterialCommunityIcons";
interface PaymentModalProps {
  onClose?: () => void;
  onSuccess?: (data: any) => void;
}
export default function PaymentModal(props: PaymentModalProps) {
  const { reference, authorizationUrl } = useLocalSearchParams();
  const [opened, setOpened] = React.useState(false);
  const webViewRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    setTimeout(() => {
      const run = `
      (function() {
      let start = 1000
        const successText = ['you paid', 'payment', 'success'];
        
        setInterval(() => {
          const elementsWithText = [];
          
          const treeWalker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
              acceptNode: function(node) {
                return successText.some(txt => node.nodeValue?.toLowerCase().includes(txt))
                  ? NodeFilter.FILTER_ACCEPT
                  : NodeFilter.FILTER_SKIP;
              }
            }
          );

          while (treeWalker.nextNode()) {
            const node = treeWalker.currentNode;
            if (node.textContent.toLowerCase().includes("cancel payment")) {
             const node = treeWalker.currentNode.parentElement;
              node.addEventListener('click', () => {
                window.ReactNativeWebView.postMessage(JSON.stringify({ cancel: true, text: "Cancel Payment" }));
              })
            }
            elementsWithText.push(node.textContent.trim());
          }

          if (elementsWithText.length > 0) {
          const data = {
            url: window.location.href,
            text: elementsWithText,
          }
            window.ReactNativeWebView.postMessage(JSON.stringify(data));
          }
          start = 3000
        }, start);
      })();
      true;
    `;

      webViewRef.current?.injectJavaScript(run);
    }, 2000);
  }, [authorizationUrl]);

  return (
    <>
      <ThemedView
        style={{
          margin: 44,
          alignItems: "flex-end",
        }}
      >
        <MaterialCommunityIcons
          onPress={props.onClose}
          name="close"
          size={44}
          color="black"
        />
      </ThemedView>
      <ScrollView
        contentContainerStyle={{
          // height: height / 1.4,
          flex: 1,
          justifyContent: "center",
          position: "relative",
          backgroundColor: "red",
        }}
      >
        <WebView
          ref={webViewRef}
          style={{ flex: 1, zIndex: 10 }}
          source={{ uri: authorizationUrl as string }}
          onMessage={(event) => {
            setOpened(true);
            console.log(event.nativeEvent.data, "called");
            // setUrl("")
            if (!event.nativeEvent.data) return;
            const data = JSON.parse(event.nativeEvent.data);

            if (data.cancel && data.text === "Cancel Payment") {
              props?.onClose?.();
              return;
            }
            if (
              data.text?.some?.((status) => status === "Payment Successful")
            ) {
              props.onSuccess?.(data);
            }
          }}
        />
        {!opened && (
          <ThemedView style={{ zIndex: 1, position: "absolute" }}>
            <ActivityIndicator size="large" />
          </ThemedView>
        )}
      </ScrollView>
    </>
  );
}
