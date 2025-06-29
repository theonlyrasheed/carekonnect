import { ThemedView } from "@/components/ThemedView";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Image, Platform, Button } from "react-native";
import { ExternalLink } from '@/components/ExternalLink';
import useTrackingTransparency from "@/hooks/useTrackingTransparency";
import { ThemedText } from "@/components/atoms/ThemedText";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ButtonWithIcon } from "@/molecules/Input/ButtonWithIcon";
import { Colors } from "@/constants/Colors";
import { saveAuthToken } from '@/store/user';


export default function DoNotScreen() { 
   const [canTrack, requestTrack] = useTrackingTransparency()
  return (
    <ParallaxScrollView
      headerBackgroundColor={"primary"}
      headerImage={
        <Ionicons size={310} name="code-slash" style={styles.headerImage} />
      }
      backgroundColor={Colors.OTHERS.ALASKAN_MIST}
    >
      <ThemedView style={styles.container}>

      <ThemedView style={styles.titleContainer}>
        <ThemedText lightColor="red">We Acknowledge your request</ThemedText>
      </ThemedView>
      <ThemedView>
        <ThemedText>
          This app needs to share your data with thirdparty services to be able
          to manage and process your data.
          You can not use this app with out enabling and giving us concent to
          share and track your data
        </ThemedText>{" "}
        <ExternalLink href="https://example.com/insurease-privacy-policy/">
          <ThemedText style={{ textDecorationLine: "underline" }}>Learn more about your data</ThemedText>
        </ExternalLink>
      </ThemedView>
      
      <ThemedView style={{ marginBottom: 55}}>
        <ThemedText>
          You have denied tracking, which means you can't use this app. 
          Please enable tracking to proceed, by re-installing the app.
        </ThemedText>

      </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  container: {
    // backgroundColor: Colors.GREEN.EIGHT
    paddingBottom: 400
  },
});
// styled-components react-native-svg @expo-google-fonts/nunito-sans usehooks-ts  react-native-gesture-handler react-native-reanimated               @rneui/base styled-components @rneui/themed
