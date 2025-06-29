import { StyleSheet } from "react-native";
import React from "react";
import { WebView, WebViewMessageEvent } from "react-native-webview";
import { Linking } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";

const url = "https://carekonnect.hexifysolutions.com/contact";

const ContactSupport = () => {
  const handleMessage = (event: WebViewMessageEvent) => {
    // Capture the URL from the WebView
    const clickedUrl = event.nativeEvent.data;
    // console.log("Clicked URL:", clickedUrl);
    Linking.openURL(clickedUrl);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        onMessage={handleMessage}
        startInLoadingState={true}
      />
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default ContactSupport;
